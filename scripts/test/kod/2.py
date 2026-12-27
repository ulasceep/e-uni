def disari():
    x = 1
    def ic():
        nonlocal x
        x += 1
        return x
    ic(); return ic(), x
print(disari()); g = 10
def degis():
    global g; g += 5
degis(); print(g)
def golge(): g = 1; return g
print(golge(), g)
def ekle(l, x=[]): x.append(l); return x
print(ekle(1), ekle(2)); c = [lambda x: x * i for i in range(3)]; print([f(2) for f in c])
i = 0
while i < 10:
    i += 1
    if i % 2: continue
    if i == 8: break
    print(i, end=" ")
else: print("bitti")
print()
for n in range(2, 20):
    for d in range(2, n):
        if n % d == 0: break
    else: print(n, end=" ")
print(); m = [[1, 2, 3], [4, 5, 6]]; tr = [[r[j] for r in m] for j in range(3)]; print(tr, [list(x) for x in zip(*m)])
b = [[0] * 2] * 3; b[0][0] = 1; print(b); import copy; d = copy.deepcopy(m); e = copy.copy(m); m[0][0] = 99; print(d, e)
frek = {}
for h in "banana": frek[h] = frek.get(h, 0) + 1
print(frek, max(frek, key=frek.get), sorted(frek.items(), key=lambda p: -p[1])); gr = {}
for w in ["elma", "armut", "erik"]: gr.setdefault(w[0], []).append(w)
print(gr)
def hanoi(n, a, c, b):
    if n == 0: return 0
    return hanoi(n - 1, a, b, c) + 1 + hanoi(n - 1, b, c, a)
print(hanoi(5, "A", "C", "B"))
def sezar(s, k):
    r = ""
    for ch in s:
        if ch.isalpha(): r += chr((ord(ch.lower()) - 97 + k) % 26 + 97)
        else: r += ch
    return r
print(sezar("Merhaba Dunya!", 3)); l = [5, 3, 8, 1]
for i in range(len(l)):
    for j in range(len(l) - 1 - i):
        if l[j] > l[j + 1]: l[j], l[j + 1] = l[j + 1], l[j]
print(l); l[1:3] = [9, 9, 9]; print(l); del l[0]; del l[1:3]; print(l); l[len(l):] = [4]; print(l); l.extend("ab"); print(l, l * 2)
def bol(a, b):
    try: return a / b
    except ZeroDivisionError: return "sifir"
    finally: print("f", end=" ")
print(bol(4, 2), bol(1, 0)); x = int(input("Sayi: ")); y = float(input()); print(x * y, x + y)
def topla(*s): return sum(s)
print(topla(), topla(1, 2.5), sum([0.1] * 10), sum([[1], [2]], [])); print(*[1, 2, 3], sep="-"); print("a", "b", sep="", end="!\n")
try:
    try: raise KeyError("k")
    except KeyError: raise ValueError("ic")
except ValueError as h: print("v", h)
def ozy(n): return ozy(n + 1)
try: ozy(0)
except RecursionError: print("derin")
s = "çöğüşıİ"; print(s.upper(), len(s), s[1], "I".lower()); print("""cok
satirli""", 'a\tb', "a\\n", r"\n"); print(5 & 3, 5 | 3, 5 ^ 3, ~5, 1 << 4, 100 >> 2, 0b101, 0xff, 1_000)
z = x = [1]; z.append(2); print(x); a = b = 0; a += 1; print(a, b); print("a" in "abc", 3 not in [1, 2], None is None); assert x, "olmaz"
u = [x ** 2 for x in range(3)]; print(u, x); q, (w, r) = 1, (2, 3); print(q, w, r); print(min("b", "a"), max([1, 5, 3], key=lambda v: -v), min([], default=0)); print("sonuc:", 1.0 * 3, 7 % 2.5, 5 // 2.0, 1e3, 123456789.123, 0.1 * 3)
print(sorted(["b", "A", "c"]), sorted(["bb", "a", "ccc"], key=len, reverse=True), "%.1f" % 0.25, f"{0.5:.0f} {1.5:.0f} {2.5:.0f}", f"{'x':<3}|", f"{True}", f"{None}", f"{[1, 'a']}", f"{1.0}", f"{12:.2f}", f"{'ab':5}|{12:5}|", "a-b-c".split("-", 1), 0)
