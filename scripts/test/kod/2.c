#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include <stdlib.h>
#include <math.h>
typedef struct Dugum { int veri; struct Dugum *sonraki; } Dugum;
typedef struct { char ad[10]; int notlar[3]; } K;
Dugum *yeni(int x) { Dugum *d = malloc(sizeof(Dugum)); d->veri = x; d->sonraki = NULL; return d; }
void ekle(Dugum **b, int x) { Dugum *d = yeni(x); d->sonraki = *b; *b = d; }
void geri(int n) { if (n == 0) return; printf("%d ", n); geri(n - 1); printf("(%d)", n); }
int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
void hanoi(int n, char a, char c, char b) { if (n == 0) return; hanoi(n - 1, a, b, c); printf("%c->%c ", a, c); hanoi(n - 1, b, c, a); }
int palin(char *s) { int i = 0, j = strlen(s) - 1; while (i < j) if (s[i++] != s[j--]) return 0; return 1; }
int main(void) {
    Dugum *bas = NULL; for (int i = 1; i <= 4; i++) ekle(&bas, i * 10);
    for (Dugum *p = bas; p; p = p->sonraki) printf("%d ", p->veri);
    printf("\n"); geri(3); printf("\n%d\n", fib(10)); hanoi(3, 'A', 'C', 'B'); printf("\n");
    char s[50] = "Merhaba", t[50]; strcpy(t, s); strcat(t, " Dunya"); printf("%s %lu %d %d\n", t, strlen(t), strcmp("abc", "abd") < 0, strcmp("a", "a"));
    for (int i = 0; t[i]; i++) t[i] = islower(t[i]) ? toupper(t[i]) : tolower(t[i]); puts(t);
    printf("%d %d %d\n", palin("kayak"), palin("kapak"), atoi("123abc"));
    int *a = malloc(3 * sizeof(int)); for (int i = 0; i < 3; i++) a[i] = i * i; a = realloc(a, 5 * sizeof(int)); a[4] = 9; printf("%d %d\n", a[2], a[4]); free(a);
    printf("%.4f %.2f %.1f %.1f\n", sqrt(2), pow(2, 10), ceil(2.1), floor(-2.1));
    K k[2] = {{"Ali", {1, 2, 3}}, {"Can", {4, 5, 6}}}; k[1].notlar[2] = 60; K kk = k[1]; kk.ad[0] = 'J'; printf("%s %s %d\n", k[1].ad, kk.ad, kk.notlar[2]);
    int n = 13, d[8], c = 0; while (n) { d[c++] = n % 2; n /= 2; } while (c--) printf("%d", d[c]); printf("\n");
    int x, y; scanf("%d %d", &x, &y); printf("%d %d\n", x, y); float f; scanf("%f", &f); printf("%.1f\n", f); char w[10]; scanf("%s", w); printf("[%s]\n", w); char q; scanf(" %c", &q); printf("[%c]\n", q);
    int top = 0, v; while (scanf("%d", &v) == 1 && v != 0) top += v; printf("%d\n", top);
    enum { PZT, SAL = 5, CAR }; printf("%d %d\n", PZT, CAR);
    int frek[11] = {0}, nt[] = {3, 5, 3, 10, 5, 3}; for (int i = 0; i < 6; i++) frek[nt[i]]++; for (int i = 0; i < 11; i++) if (frek[i]) printf("%d:%d ", i, frek[i]); printf("\n");
    char *isim[] = {"Ali", "Veli"}; for (int i = 0; i < 2; i++) printf("%s ", isim[i]); printf("\n");
    long long bb = 1; for (int i = 0; i < 40; i++) bb *= 2; printf("%lld\n", bb); long L = 100000L * 100000L; printf("%ld\n", L);
    double o = 0; int say = 0; for (double i = 0; i < 1; i += 0.25) { o += i; say++; } printf("%.3f %d\n", o / say, say);
    printf("%5d|%-5d|%05.1f|%.3s|%*d\n", 42, 42, 3.14159, "abcdef", 6, 7); printf("ğüş %s\n", "çö");
    printf("%d %c %d\n", '9' - '0', 'a' + 2, (char) 300); unsigned char uc = 250; uc += 10; printf("%d\n", uc); short sh = 32767; sh++; printf("%d\n", sh);
    int i = 0; for (;;) { if (++i > 5) break; if (i % 2) continue; printf("%d ", i); } printf("\n"); int z = (1, 2, 3); printf("%d\n", z); z = x = 4; printf("%d %d\n", z, x);
    return 0;
}
