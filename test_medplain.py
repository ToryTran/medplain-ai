import unittest
from medplain import evaluate_vitals


class TestMedPlain(unittest.TestCase):
    def test_normal_baseline(self):
        res = evaluate_vitals(114, 74, 5.3, 88, 98)
        self.assertEqual(res["blood_pressure"]["status"], "NORMAL")
        self.assertEqual(res["hba1c"]["status"], "NORMAL")
        self.assertEqual(res["ldl"]["status"], "NORMAL")
        self.assertEqual(res["spo2"]["status"], "NORMAL")

    def test_borderline_and_high_flags(self):
        res = evaluate_vitals(145, 92, 6.1, 165, 89)
        self.assertEqual(res["blood_pressure"]["status"], "HIGH")
        self.assertEqual(res["hba1c"]["status"], "BORDERLINE")
        self.assertEqual(res["ldl"]["status"], "HIGH")
        self.assertEqual(res["spo2"]["status"], "LOW")


if __name__ == "__main__":
    unittest.main()
