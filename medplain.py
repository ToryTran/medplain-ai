#!/usr/bin/env python3
"""MedPlain AI — Public Clinical Reference Range Evaluator (Educational Only, Zero PHI)."""
import argparse
import json


def evaluate_vitals(systolic: int, diastolic: int, hba1c: float, ldl: int, spo2: int) -> dict:
    bp_status = "HIGH" if (systolic >= 140 or diastolic >= 90) else ("BORDERLINE" if (systolic >= 120 or diastolic >= 80) else "NORMAL")
    a1c_status = "HIGH" if hba1c >= 6.5 else ("BORDERLINE" if hba1c >= 5.7 else "NORMAL")
    ldl_status = "HIGH" if ldl >= 160 else ("BORDERLINE" if ldl >= 100 else "NORMAL")
    spo2_status = "LOW" if spo2 < 90 else ("BORDERLINE" if spo2 < 95 else "NORMAL")

    return {
        "blood_pressure": {"value": f"{systolic}/{diastolic} mmHg", "status": bp_status},
        "hba1c": {"value": f"{hba1c}%", "status": a1c_status},
        "ldl": {"value": f"{ldl} mg/dL", "status": ldl_status},
        "spo2": {"value": f"{spo2}%", "status": spo2_status},
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Evaluate sample vital/lab ranges.")
    parser.add_argument("--sys", type=int, default=136)
    parser.add_argument("--dia", type=int, default=86)
    parser.add_argument("--a1c", type=float, default=6.1)
    parser.add_argument("--ldl", type=int, default=135)
    parser.add_argument("--spo2", type=int, default=96)
    args = parser.parse_args()
    print(json.dumps(evaluate_vitals(args.sys, args.dia, args.a1c, args.ldl, args.spo2), indent=2))


if __name__ == "__main__":
    main()
