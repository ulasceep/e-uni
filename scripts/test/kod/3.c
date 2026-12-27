#include <stdio.h>
#include <string.h>
int ara(int a[], int lo, int hi, int x) { if (lo > hi) return -1; int m = (lo + hi) / 2; if (a[m] == x) return m; if (a[m] < x) return ara(a, m + 1, hi, x); return ara(a, lo, m - 1, x); }
int enb(int a[], int l, int r) { if (l == r) return a[l]; int m = (l + r) / 2; int x = enb(a, l, m), y = enb(a, m + 1, r); return x > y ? x : y; }
long us(long b, int e) { if (e == 0) return 1; long h = us(b, e / 2); return (e % 2) ? h * h * b : h * h; }
int bol(int a[], int lo, int hi) { int p = a[hi], i = lo - 1; for (int j = lo; j < hi; j++) if (a[j] <= p) { i++; int t = a[i]; a[i] = a[j]; a[j] = t; } int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t; return i + 1; }
void hizli(int a[], int lo, int hi) { if (lo < hi) { int p = bol(a, lo, hi); hizli(a, lo, p - 1); hizli(a, p + 1, hi); } }
void yaz(int m[][3], int s) { for (int i = 0; i < s; i++) { for (int j = 0; j < 3; j++) printf("%3d", m[i][j]); printf("\n"); } }
int asal(int n) { if (n < 2) return 0; for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0; return 1; }
int ebob(int a, int b) { while (b) { int t = a % b; a = b; b = t; } return a; }
double ort(const int *a, int n) { double t = 0; for (int i = 0; i < n; i++) t += a[i]; return t / n; }
void minmax(int *a, int n, int *mn, int *mx) { *mn = *mx = a[0]; for (int i = 1; i < n; i++) { if (a[i] < *mn) *mn = a[i]; if (a[i] > *mx) *mx = a[i]; } }
char harf(int n) { if (n >= 90) return 'A'; else if (n >= 80) return 'B'; else return 'F'; }
int main() {
  int a[16]; for (int i = 0; i < 16; i++) a[i] = 2 * i + 1; printf("%d %d\n", ara(a, 0, 15, 25), ara(a, 0, 15, 4));
  int b[] = {5, 2, 9, 1, 7, 3}, n = sizeof b / sizeof b[0]; printf("%d %ld\n", enb(b, 0, n - 1), us(2, 13)); hizli(b, 0, n - 1); for (int i = 0; i < n; i++) printf("%d%c", b[i], i < n - 1 ? ',' : '\n');
  int m[2][3] = {1, 2, 3, 4, 5, 6}, tr[3][2]; for (int i = 0; i < 2; i++) for (int j = 0; j < 3; j++) tr[j][i] = m[i][j]; yaz(m, 2); for (int i = 0; i < 3; i++) printf("%d %d\n", tr[i][0], tr[i][1]);
  for (int i = 0; i < 30; i++) if (asal(i)) printf("%d ", i); printf("\n%d %.2f\n", ebob(48, 36), ort(b, n)); int mn, mx; minmax(b, n, &mn, &mx); printf("%d %d %c%c\n", mn, mx, harf(85), harf(20));
  char s[] = "bilgisayar programlama dersi"; int k = 0, ic = 0; for (int i = 0; s[i]; i++) { if (s[i] != ' ' && !ic) { k++; ic = 1; } else if (s[i] == ' ') ic = 0; } printf("%d\n", k);
  for (int i = 0; s[i]; i++) if (s[i] >= 'a' && s[i] <= 'z') s[i] = (s[i] - 'a' + 3) % 26 + 'a'; printf("%s\n", s);
  for (int i = 0, j = strlen(s) - 1; i < j; i++, j--) { char t = s[i]; s[i] = s[j]; s[j] = t; } printf("%.10s\n", s);
  int x = 5, *p = &x, **pp = &p; **pp = 8; printf("%d %d\n", x, *p + 1); int y = x++ * 2; y += --x; printf("%d %d\n", x, y);
  for (int i = 1; i <= 4; i++) { for (int j = 0; j < 4 - i; j++) printf(" "); for (int j = 0; j < 2 * i - 1; j++) printf("*"); printf("\n"); }
  float f = 0.1f; double d = 0.1; printf("%d %.10f %.10f\n", f == d, f, d); printf("%d %d\n", 1 / 3 * 3, (int) (1.0 / 3 * 3)); unsigned u = 3000000000u; printf("%u %d\n", u, u > 5); int neg = -17; printf("%d %d %d\n", neg / 5, neg % 5, neg >> 1); printf("%x %X %#d\n", 48879, 48879, 5);
  int secim = 2; switch (secim) { case 1: { printf("bir\n"); break; } case 2: { int q = 9; printf("iki %d\n", q); } default: printf("dustu\n"); } printf("%s", "bitti\n"); return 0; }
