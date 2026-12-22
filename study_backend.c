/*
 * STUDY TRACK native storage and analytics worker.
 * The JavaScript middleware invokes this program with a data file and a
 * command. JSON travels over standard input and output.
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>
#include <limits.h>
#ifdef _WIN32
#include <windows.h>
#include <io.h>
#include <fcntl.h>
#endif

#define MAX_BYTES (4 * 1024 * 1024)
#define MAX_DEPTH 64

typedef struct {
    char type;
    int start, end, next;
} Token;

typedef struct {
    const char *text;
    int length, pos, count, failed;
    Token *tokens;
} Parser;

static void skip_space(Parser *p) {
    while (p->pos < p->length && isspace((unsigned char)p->text[p->pos])) p->pos++;
}

static int parse_value(Parser *p, int depth) {
    int index, start;
    char c;
    skip_space(p);
    if (depth > MAX_DEPTH || p->pos >= p->length || p->count >= p->length) {
        p->failed = 1;
        return -1;
    }
    index = p->count++;
    start = p->pos;
    c = p->text[p->pos++];
    p->tokens[index].start = start;
    if (c == '{' || c == '[') {
        char close = c == '{' ? '}' : ']';
        p->tokens[index].type = c;
        skip_space(p);
        if (p->pos < p->length && p->text[p->pos] == close) p->pos++;
        else {
            for (;;) {
                if (c == '{') {
                    int key = parse_value(p, depth + 1);
                    if (key < 0 || p->tokens[key].type != 's') { p->failed = 1; return -1; }
                    skip_space(p);
                    if (p->pos >= p->length || p->text[p->pos++] != ':') { p->failed = 1; return -1; }
                }
                if (parse_value(p, depth + 1) < 0) return -1;
                skip_space(p);
                if (p->pos >= p->length) { p->failed = 1; return -1; }
                if (p->text[p->pos] == close) { p->pos++; break; }
                if (p->text[p->pos++] != ',') { p->failed = 1; return -1; }
            }
        }
    } else if (c == '"') {
        p->tokens[index].type = 's';
        while (p->pos < p->length && p->text[p->pos] != '"') {
            unsigned char ch = (unsigned char)p->text[p->pos++];
            if (ch < 32) { p->failed = 1; return -1; }
            if (ch == '\\') {
                int j;
                if (p->pos >= p->length) { p->failed = 1; return -1; }
                ch = (unsigned char)p->text[p->pos++];
                if (ch == 'u') {
                    for (j = 0; j < 4; j++) {
                        if (p->pos >= p->length || !isxdigit((unsigned char)p->text[p->pos++])) {
                            p->failed = 1; return -1;
                        }
                    }
                } else if (!strchr("\"\\/bfnrt", ch)) { p->failed = 1; return -1; }
            }
        }
        if (p->pos >= p->length) { p->failed = 1; return -1; }
        p->pos++;
    } else {
        int n;
        p->tokens[index].type = 'p';
        while (p->pos < p->length && !isspace((unsigned char)p->text[p->pos]) &&
               !strchr(",]}", p->text[p->pos])) p->pos++;
        n = p->pos - start;
        if (!((n == 4 && !strncmp(p->text + start, "true", 4)) ||
              (n == 5 && !strncmp(p->text + start, "false", 5)) ||
              (n == 4 && !strncmp(p->text + start, "null", 4)))) {
            char *end;
            if (!(c == '-' || isdigit((unsigned char)c))) { p->failed = 1; return -1; }
            strtod(p->text + start, &end);
            if (end != p->text + p->pos) { p->failed = 1; return -1; }
        }
    }
    p->tokens[index].end = p->pos;
    p->tokens[index].next = p->count;
    return index;
}

static int parse_document(Parser *p, const char *text, int length) {
    memset(p, 0, sizeof(*p));
    p->text = text;
    p->length = length;
    p->tokens = (Token *)calloc((size_t)length + 1, sizeof(Token));
    if (!p->tokens) return 0;
    if (parse_value(p, 0) != 0) return 0;
    skip_space(p);
    return !p->failed && p->pos == length && p->tokens[0].type == '{';
}

static int string_equal(Parser *p, int token, const char *value) {
    Token t;
    size_t n = strlen(value);
    if (token < 0) return 0;
    t = p->tokens[token];
    return t.type == 's' && t.end - t.start == (int)n + 2 &&
           !memcmp(p->text + t.start + 1, value, n);
}

static int same_string(Parser *p, int a, int b) {
    Token x, y;
    if (a < 0 || b < 0) return 0;
    x = p->tokens[a]; y = p->tokens[b];
    return x.type == 's' && y.type == 's' && x.end - x.start == y.end - y.start &&
           !memcmp(p->text + x.start, p->text + y.start, (size_t)(x.end - x.start));
}

static int field(Parser *p, int object, const char *name) {
    int i, end;
    if (object < 0 || p->tokens[object].type != '{') return -1;
    end = p->tokens[object].next;
    for (i = object + 1; i < end;) {
        int value = p->tokens[i].next;
        if (value >= end) return -1;
        if (string_equal(p, i, name)) return value;
        i = p->tokens[value].next;
    }
    return -1;
}

static int integer_field(Parser *p, int object, const char *name, int fallback) {
    int t = field(p, object, name);
    long value;
    char *end;
    if (t < 0 || p->tokens[t].type != 'p') return fallback;
    value = strtol(p->text + p->tokens[t].start, &end, 10);
    if (end != p->text + p->tokens[t].end || value < 0 || value > 1000000) return fallback;
    return (int)value;
}

static int date_number(const char *s, int n) {
    static const int offsets[] = {0,31,59,90,120,151,181,212,243,273,304,334};
    static const int lengths[] = {31,28,31,30,31,30,31,31,30,31,30,31};
    int y, m, d, leap, i;
    if (n != 10 || s[4] != '-' || s[7] != '-') return -1;
    for (i = 0; i < n; i++) if (i != 4 && i != 7 && !isdigit((unsigned char)s[i])) return -1;
    y = (s[0]-'0')*1000 + (s[1]-'0')*100 + (s[2]-'0')*10 + s[3]-'0';
    m = (s[5]-'0')*10 + s[6]-'0'; d = (s[8]-'0')*10 + s[9]-'0';
    leap = (y % 4 == 0 && (y % 100 != 0 || y % 400 == 0));
    if (y < 1900 || m < 1 || m > 12 || d < 1 || d > lengths[m-1] + (m == 2 && leap)) return -1;
    y--;
    return 365*y + y/4 - y/100 + y/400 + offsets[m-1] + (leap && m > 2) + d;
}

static int token_date(Parser *p, int t) {
    Token x;
    if (t < 0 || p->tokens[t].type != 's') return -1;
    x = p->tokens[t];
    return date_number(p->text + x.start + 1, x.end - x.start - 2);
}

static int valid_workspace(Parser *p) {
    int subjects = field(p, 0, "subjects"), sessions = field(p, 0, "sessions");
    int tasks = field(p, 0, "tasks"), profile = field(p, 0, "profile");
    return subjects >= 0 && p->tokens[subjects].type == '[' &&
           sessions >= 0 && p->tokens[sessions].type == '[' &&
           tasks >= 0 && p->tokens[tasks].type == '[' &&
           profile >= 0 && p->tokens[profile].type == '{';
}

static char *read_stream(FILE *file, int *length) {
    char *data = (char *)malloc(MAX_BYTES + 1);
    size_t n;
    if (!data) return NULL;
    n = fread(data, 1, MAX_BYTES, file);
    if (ferror(file) || (n == MAX_BYTES && fgetc(file) != EOF)) { free(data); return NULL; }
    data[n] = 0;
    *length = (int)n;
    return data;
}

static char *read_file(const char *path, int *length, int *missing) {
    FILE *f = fopen(path, "rb");
    char *data;
    if (!f) { *missing = 1; return NULL; }
    data = read_stream(f, length);
    fclose(f);
    return data;
}

static int write_file(const char *path, const char *data, int length) {
    size_t n = strlen(path);
    char *temp = (char *)malloc(n + 5);
    FILE *f;
    int ok;
    if (!temp) return 0;
    memcpy(temp, path, n); memcpy(temp + n, ".tmp", 5);
    f = fopen(temp, "wb");
    if (!f) { free(temp); return 0; }
    ok = fwrite(data, 1, (size_t)length, f) == (size_t)length;
    if (fclose(f) != 0) ok = 0;
    if (ok) {
#ifdef _WIN32
        ok = MoveFileExA(temp, path, MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH) != 0;
#else
        ok = rename(temp, path) == 0;
#endif
    }
    if (!ok) remove(temp);
    free(temp);
    return ok;
}

static int compare_ints(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static int analytics(Parser *p, int days, const char *today_text) {
    int today = date_number(today_text, (int)strlen(today_text));
    int subjects = field(p, 0, "subjects"), sessions = field(p, 0, "sessions");
    int i, count = 0, unique = 0, streak = 0, best = 0, run = 0, prev = -2;
    int daily[90] = {0}, total = 0, previous = 0, all = 0, selected = 0;
    int *dates;
    if (today < 0 || days < 1 || days > 90 || subjects < 0 || sessions < 0) return 3;
    dates = (int *)malloc(((size_t)p->count + 1) * sizeof(int));
    if (!dates) return 4;
    for (i = sessions + 1; i < p->tokens[sessions].next; i = p->tokens[i].next) {
        int date = token_date(p, field(p, i, "date"));
        int minutes = integer_field(p, i, "minutes", 0);
        if (date < 0 || date > today || minutes <= 0 || minutes > 1440) continue;
        dates[count++] = date;
        all += minutes;
        if (date >= today - days + 1) {
            daily[date - (today - days + 1)] += minutes;
            total += minutes; selected++;
        } else if (date >= today - days * 2 + 1) previous += minutes;
    }
    qsort(dates, (size_t)count, sizeof(int), compare_ints);
    for (i = 0; i < count; i++) {
        if (dates[i] == prev) continue;
        run = dates[i] == prev + 1 ? run + 1 : 1;
        if (run > best) best = run;
        prev = dates[i];
        dates[unique++] = dates[i];
    }
    if (unique && (dates[unique-1] == today || dates[unique-1] == today-1)) {
        streak = 1;
        for (i = unique-1; i > 0 && dates[i-1] == dates[i]-1; i--) streak++;
    }
    printf("{\"totalMinutes\":%d,\"previousMinutes\":%d,\"allMinutes\":%d,\"sessionCount\":%d,",
           total, previous, all, selected);
    printf("\"streak\":%d,\"bestStreak\":%d,\"daily\":[", streak, best);
    for (i = 0; i < days; i++) printf("%s%d", i ? "," : "", daily[i]);
    printf("],\"subjects\":[");
    {
        int s, first = 1;
        for (s = subjects+1; s < p->tokens[subjects].next; s = p->tokens[s].next) {
            int id = field(p, s, "id"), j, minutes = 0;
            if (id < 0 || p->tokens[id].type != 's') continue;
            for (j = sessions+1; j < p->tokens[sessions].next; j = p->tokens[j].next) {
                int date = token_date(p, field(p, j, "date"));
                int m = integer_field(p, j, "minutes", 0);
                if (date >= today-days+1 && date <= today && m > 0 && m <= 1440 &&
                    same_string(p, id, field(p, j, "subjectId"))) minutes += m;
            }
            printf("%s{\"id\":", first ? "" : ","); first = 0;
            fwrite(p->text + p->tokens[id].start, 1, (size_t)(p->tokens[id].end-p->tokens[id].start), stdout);
            printf(",\"minutes\":%d}", minutes);
        }
    }
    printf("]}");
    free(dates);
    return 0;
}

int main(int argc, char **argv) {
    char *data = NULL;
    int length = 0, missing = 0, result = 0;
    Parser parser;
    memset(&parser, 0, sizeof(parser));
#ifdef _WIN32
    _setmode(_fileno(stdin), _O_BINARY);
    _setmode(_fileno(stdout), _O_BINARY);
#endif
    if (argc < 3) return 3;
    if (!strcmp(argv[2], "put")) data = read_stream(stdin, &length);
    else data = read_file(argv[1], &length, &missing);
    if (!data) return missing ? 2 : 4;
    if (!parse_document(&parser, data, length) || !valid_workspace(&parser)) result = 3;
    else if (!strcmp(argv[2], "put")) {
        if (!write_file(argv[1], data, length)) result = 4;
        else printf("{\"ok\":true}");
    } else if (!strcmp(argv[2], "get")) fwrite(data, 1, (size_t)length, stdout);
    else if (!strcmp(argv[2], "analytics") && argc == 5) result = analytics(&parser, atoi(argv[3]), argv[4]);
    else result = 3;
    free(parser.tokens);
    free(data);
    return result;
}
