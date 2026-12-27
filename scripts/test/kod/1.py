import math, copy
from math import sqrt as kok
print(7 // 2, -7 // 2, -7 % 3, 7 % -3, 7 / 2, 2 ** 10, 2 ** -1, 2 ** 0.5, 10 ** 30, 7.5 // 2, -7.5 % 2)
print(1e16, 1e15, 0.0001, 0.00001, 1.0, 1/3, 2/3, 100.0, 1e100, 0.1 + 0.2, float("inf"), -0.0)
print(round(2.5), round(3.5), round(2.675, 2), round(1.005, 2), round(-2.5), round(1234, -2), round(0.125, 2), round(5))
print(f"{3.14159:.2f} {42:05d} {42:>6} {42:<6}| {42:^6}| {'a':>4} {'abc':*^9} {1234567:,} {0.256:.1%} {255:x} {255:b} {-5:+d} {5:+d} {3:.1f} {1e10:g} {12345.678:.3e}")
a = 5; ad = "Ali"; print(f"{a=} {ad!r} {ad=} {a + 1} {{x}} {'evet' if a > 3 else 'hayir'} {a:>{a}}")
print("%d %s %.2f %5d|%-5d|%05d %x %%" % (3, "x", 2.5, 42, 42, 42, 255), "%s" % [1, 2])
print("{} {1}".replace("1", "") .format(1, 2), "{0}-{1}-{0}".format("a", "b"), "{ad} {n:.1f}".format(ad="Can", n=2))
l = [3, 1, 2]; m = l; n = l[:]; m.append(9); l += [7]; print(l, m, n, l is m, l is n, l == m)
l.sort(); print(l, sorted(l, reverse=True), l.pop(), l.pop(0), l, l.index(3), l.count(3)); l.insert(1, 100); l.remove(3); l.reverse(); print(l, len(l), sum(l), max(l), min(l))
print(l[-1], l[::-1], [0, 1, 2, 3, 4, 5][1:5:2], [0, 1, 2, 3][-2:], "merhaba"[1:4], "merhaba"[::-1], "abc"[10:])
s = {"a": 1, "b": 2}; s["c"] = 3; print(s, s.get("z"), s.get("z", 0), "a" in s, list(s.keys()), list(s.values()), list(s.items()), len(s)); del s["a"]; print(s.pop("b"), s)
for i, (k, v) in enumerate({"x": 1, "y": 2}.items(), 1): print(i, k, v, end="; ")
print()
k = {3, 1, 2, 3}; print(k, len(k), k | {5}, k & {1, 9}, k - {1}, k ^ {1, 7}, set(), {1} <= k); k.add(4); k.discard(1); print(k)
t = (1, 2, 3); x, y, *z = [1, 2, 3, 4]; print(t, (1,), (), t[1], t + (4,), x, y, z, t * 2); x, y = y, x; print(x, y)
print([i * i for i in range(5) if i % 2], {i: i * i for i in range(3)}, {i % 3 for i in range(10)}, [(i, j) for i in range(2) for j in range(2)], sum(i for i in range(5)), [[0] * 3 for _ in range(2)])
def f(a, b=2, *c, d=4, **e): return a, b, c, d, e
print(f(1), f(1, 3, 5, 6, d=7, z=8), f(b=1, a=2), f(*[1, 2, 3], **{"q": 1}))
def fakt(n): return 1 if n <= 1 else n * fakt(n - 1)
print(fakt(25), kok(16), math.pi, math.floor(-2.5), math.ceil(2.1), math.gcd(12, 18), math.sqrt(2), math.factorial(5))
print("Merhaba Dunya".upper(), "ABC".lower(), " x ".strip(), "a,b,,c".split(","), "a b  c".split(), "-".join(["a", "b"]), "banana".replace("a", "o"), "banana".replace("a", "o", 2), "banana".find("n"), "banana".find("z"), "banana".count("an"), "abc".isalpha(), "12".isdigit(), "ab c".title(), "7".zfill(3), "x".center(5, "-"), "abc".startswith("ab"))
print("it's", ["it's", 'a"b', "a\nb", None, True, 1.5], str(5) + "5", int("42") + 1, int("101", 2), float("2.5"), bool(""), bool([0]), int(3.99), int(-3.99), type(5), type("a"))
print(ord("a"), chr(98), bin(10), hex(255), abs(-3), divmod(17, 5), pow(2, 5, 7), any([0, 1]), all([1, 0]), list(zip([1, 2], "ab")), list(map(str, [1, 2])), list(filter(lambda x: x > 1, [1, 2, 3])), list(reversed([1, 2, 3])))
print(1 < 2 < 3, 1 < 2 > 5, not True, 5 and 0, 0 or "x", None or [], 3 == 3.0, "a" < "b", [1, 2] < [1, 3], isinstance(True, int), 1 if [] else 2)
try: print(1 / 0)
except ZeroDivisionError as h: print("hata:", h)
else: print("yok")
finally: print("son")
for ifade in ["int('a')", "x"]:
    try:
        if ifade == "x": raise ValueError("ozel", 3)
        int("abc")
    except (ValueError, KeyError) as h: print(h, repr(h))
try: [1][5]
except IndexError as h: print(h)
try: {"a": 1}["b"]
except KeyError as h: print(h)
try: "a" + 1
except TypeError as h: print(h)
try: 1 + "a"
except TypeError as h: print(h)
try: len(5)
except TypeError as h: print(h)
try: yokki
except NameError as h: print(h)
