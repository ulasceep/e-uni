#include <stdio.h>
#define N 5
#define PI 3.14159
typedef struct { int no; char ad[20]; float not1; double ort; } Ogr;
struct Nokta { int x, y; };
int kup(int x) { return x * x * x; }
void sifirla(int a[], int n) { for (int i = 0; i < n; i++) a[i] = 0; }
void takas(int *a, int *b) { int t = *a; *a = *b; *b = t; }
struct Nokta topla(struct Nokta a, struct Nokta b) { struct Nokta c; c.x = a.x + b.x; c.y = a.y + b.y; return c; }
int sayac() { static int s = 0; return ++s; }
int g = 7;
int main() {
    int a[N] = {5, 3}, b[] = {1, 2, 3}, i, j;
    for (i = 0; i < N; i++) printf("%d ", a[i]);
    printf("\n%zu %zu %zu %zu\n", sizeof(a), sizeof(a) / sizeof(a[0]), sizeof(Ogr), sizeof(struct Nokta));
    Ogr o = {12, "Ayse", 85.5f, 3.25};
    printf("%d %s %.1f %5.2f|%-8s|%8s|%05d|%+d|%x|%o|%c|%%\n", o.no, o.ad, o.not1, o.ort, o.ad, o.ad, 42, 7, 255, 8, 'A' + 1);
    struct Nokta p = {1, 2}, q = {3, 4}, r = topla(p, q), *pp = &r;
    pp->x *= 10; (*pp).y--;
    printf("%d %d\n", r.x, r.y);
    int x = 3, y = 4; takas(&x, &y); printf("%d %d\n", x, y);
    printf("%d %d %d\n", 7 / 2, -7 / 2, -7 % 3);
    printf("%.3f %f %g %g %e\n", 7 / 2.0, 1.0f / 3, 0.0001, 1e10, 12345.678);
    int k = 5; int m = k++ + ++k; printf("%d %d\n", k, m);
    printf("%d %d %d\n", 5 & 3, 5 | 3, 1 << 4);
    char s[] = "Merhaba"; int u = 0; while (s[u] != '\0') u++; printf("%d %c %d\n", u, s[1], 'a');
    printf("%d %d %d\n", sayac(), 0, 0); sayac(); printf("%d\n", sayac());
    unsigned int us = 0; us--; printf("%u\n", us);
    int buyuk = 2147483647; buyuk = buyuk + 0; printf("%d\n", buyuk);
    double d = 2.5; printf("%.0f %.0f %.2f %.1f\n", d, 3.5, 0.125, 0.25);
    int c = (int) 3.99; printf("%d %d\n", c, (int) -3.99);
    char ch = 'x'; ch -= 32; putchar(ch); putchar('\n');
    switch (k) { case 1: printf("bir"); case 7: printf("yedi"); case 8: printf("sekiz"); break; default: printf("yok"); }
    printf("\n");
    for (i = 0, j = 10; i < j; i++, j -= 2) if (i == 2) continue; else printf("%d-%d ", i, j);
    do { i--; } while (i > 0); printf("%d\n", i);
    int mat[2][3] = {{1, 2, 3}, {4, 5, 6}}; int top = 0;
    for (i = 0; i < 2; i++) for (j = 0; j < 3; j++) top += mat[i][j];
    printf("%d %d\n", top, mat[1][2]);
    int *ip = b; printf("%d %d %d %ld\n", *ip, *(ip + 1), ip[2], (long)(&b[2] - ip)); ip++; printf("%d\n", *ip++); printf("%d\n", *ip);
    printf("%s\n", x > 3 ? "buyuk" : "kucuk"); printf("%d\n", kup(3) + g);
    sifirla(a, 3); printf("%d %d %d\n", a[0], a[1], a[4]);
    printf("%d %d\n", !5, !!5); printf("%.2f\n", (float)5 / 2); printf("%d\n", 'A' < 'B');
    printf("%d\n", 10 == 10 && 3 > 2 || 0); printf("%lu\n", sizeof(double) + sizeof(char));
    return 0;
}
