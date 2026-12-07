/**
 * MedPlain AI — Public Clinical Reference Range Evaluator (100% Educational, Zero PHI).
 * Sources: AHA/ACC Blood Pressure Guidelines, ADA HbA1c/Glucose Guidelines, NCEP Lipid Panel.
 */
(function (globalScope) {
  function evaluateVitals({ systolic, diastolic, hba1c, ldl, spo2 }, lang = "en") {
    const items = [];
    const isVi = lang === "vi";

    // 1. Blood Pressure (AHA/ACC)
    let bpStatus = "NORMAL";
    let bpPct = 45;
    let bpNote = isVi
      ? "Huyết áp nằm trong vùng bình thường (<120/80 mmHg)."
      : "Blood pressure is within the normal range (<120/80 mmHg).";
    if (systolic >= 140 || diastolic >= 90) {
      bpStatus = "HIGH";
      bpPct = 92;
      bpNote = isVi
        ? "Huyết áp đang ở mức cao (Giai đoạn 2 theo AHA). Nên đo lại sau khi nghỉ ngơi 5 phút và trao đổi với bác sĩ."
        : "Blood pressure is elevated (Stage 2 range). Re-check after 5 minutes of rest and discuss with your clinician.";
    } else if (systolic >= 120 || diastolic >= 80) {
      bpStatus = "BORDERLINE";
      bpPct = 70;
      bpNote = isVi
        ? "Huyết áp hơi cao hơn mức tối ưu (120–139 / 80–89). Nên theo dõi đều đặn hàng ngày."
        : "Blood pressure is slightly above optimal (120–139 / 80–89). Worth tracking consistently.";
    }
    items.push({
      key: "bp",
      name: isVi ? "Huyết áp (Blood Pressure)" : "Blood Pressure",
      valueText: `${systolic}/${diastolic} mmHg`,
      status: bpStatus,
      pct: bpPct,
      note: bpNote,
    });

    // 2. HbA1c (ADA)
    let a1cStatus = "NORMAL";
    let a1cPct = 40;
    let a1cNote = isVi
      ? "Đường huyết trung bình 3 tháng ở mức bình thường (<5.7%)."
      : "3-month average blood sugar is in the normal range (<5.7%).";
    if (hba1c >= 6.5) {
      a1cStatus = "HIGH";
      a1cPct = 90;
      a1cNote = isVi
        ? "Chỉ số HbA1c ≥ 6.5% cho thấy đường huyết trung bình cao. Cần hỏi bác sĩ về mục tiêu kiểm soát cá nhân."
        : "HbA1c ≥ 6.5% indicates elevated average blood sugar. Ask your doctor about your personalized target.";
    } else if (hba1c >= 5.7) {
      a1cStatus = "BORDERLINE";
      a1cPct = 68;
      a1cNote = isVi
        ? "Mức tiền tiểu đường (5.7% – 6.4%). Điều chỉnh ăn uống và vận động nhẹ thường cải thiện rất tốt."
        : "Prediabetes range (5.7% – 6.4%). Diet and light daily activity often help bring this down.";
    }
    items.push({
      key: "hba1c",
      name: "HbA1c",
      valueText: `${hba1c}%`,
      status: a1cStatus,
      pct: a1cPct,
      note: a1cNote,
    });

    // 3. LDL Cholesterol
    let ldlStatus = "NORMAL";
    let ldlPct = 42;
    let ldlNote = isVi
      ? "Cholesterol xấu (LDL) ở mức tối ưu (<100 mg/dL)."
      : "LDL ('bad') cholesterol is in the optimal range (<100 mg/dL).";
    if (ldl >= 160) {
      ldlStatus = "HIGH";
      ldlPct = 90;
      ldlNote = isVi
        ? "LDL ≥ 160 mg/dL là mức cao. Nên hỏi bác sĩ về chế độ ăn giảm mỡ bão hòa hoặc hướng xử lý."
        : "LDL ≥ 160 mg/dL is high. Discuss dietary fats and management options with your doctor.";
    } else if (ldl >= 100) {
      ldlStatus = "BORDERLINE";
      ldlPct = 68;
      ldlNote = isVi
        ? "LDL hơi cao hơn mức tối ưu (100–159 mg/dL)."
        : "LDL is above optimal (100–159 mg/dL), depending on your overall cardiovascular risk.";
    }
    items.push({
      key: "ldl",
      name: isVi ? "Cholesterol LDL" : "LDL Cholesterol",
      valueText: `${ldl} mg/dL`,
      status: ldlStatus,
      pct: ldlPct,
      note: ldlNote,
    });

    // 4. SpO2
    let spo2Status = "NORMAL";
    let spo2Pct = 88;
    let spo2Note = isVi
      ? "Độ bão hòa oxy máu bình thường (95% – 100%)."
      : "Blood oxygen saturation is normal (95% – 100%).";
    if (spo2 < 90) {
      spo2Status = "LOW";
      spo2Pct = 28;
      spo2Note = isVi
        ? "SpO2 dưới 90% là thấp. Nếu cảm thấy khó thở hoặc chóng mặt, hãy liên hệ cơ sở y tế ngay."
        : "SpO2 below 90% is low. If experiencing shortness of breath, seek medical attention promptly.";
    } else if (spo2 < 95) {
      spo2Status = "BORDERLINE";
      spo2Pct = 55;
      spo2Note = isVi
        ? "SpO2 hơi thấp (90%–94%). Làm ấm ngón tay và đo lại, hoặc trao đổi với bác sĩ nếu có bệnh phổi."
        : "SpO2 is mildly below normal (90%–94%). Warm your finger and re-measure, or check with your doctor.";
    }
    items.push({
      key: "spo2",
      name: isVi ? "Oxy máu (SpO2)" : "Oxygen Saturation (SpO2)",
      valueText: `${spo2}%`,
      status: spo2Status,
      pct: spo2Pct,
      note: spo2Note,
    });

    return items;
  }

  function buildDemoAiSummary(items, lang = "en") {
    const isVi = lang === "vi";
    const flagged = items.filter((i) => i.status !== "NORMAL");
    if (flagged.length === 0) {
      return {
        provider: "Built-in Clinical Demo Mode",
        summary: isVi
          ? "Tất cả 4 chỉ số bạn nhập đều nằm trong ngưỡng bình thường. Hãy tiếp tục duy trì thói quen sinh hoạt và đo kiểm tra định kỳ."
          : "All 4 measurements are within standard reference ranges. Keep up your current routine and regular check-ups.",
        questions: isVi
          ? [
              "Với các chỉ số hiện tại, bao lâu tôi nên xét nghiệm kiểm tra lại một lần?",
              "Tôi có cần điều chỉnh chế độ ăn uống hay vận động nào để duy trì kết quả này không?",
              "Mục tiêu chỉ số riêng phù hợp với độ tuổi của tôi là bao nhiêu?",
            ]
          : [
              "Based on these readings, how often should I repeat these checks?",
              "Are there any lifestyle habits I should keep or adjust for my age group?",
              "What are my personalized target ranges for the next 6 months?",
            ],
      };
    }

    const names = flagged.map((f) => f.name).join(", ");
    return {
      provider: "Built-in Clinical Demo Mode",
      summary: isVi
        ? `Có ${flagged.length} chỉ số cần lưu ý (${names}). Các mức này không phải chẩn đoán bệnh ngay lập tức, nhưng rất hữu ích để bạn mang theo trao đổi trong buổi khám sắp tới.`
        : `${flagged.length} measurement(s) are outside the optimal range (${names}). Single readings are not a diagnosis, but sharing these trends with your doctor helps guide next steps.`,
      questions: isVi
        ? [
            `Chỉ số ${flagged[0].name} (${flagged[0].valueText}) hiện tại có cần theo dõi thêm ở nhà trong 2 tuần tới không?`,
            "Tôi nên thay đổi thói quen ăn uống hoặc giờ uống thuốc nào trước khi làm xét nghiệm lại?",
            "Dấu hiệu nào cho thấy tôi cần liên hệ bác sĩ sớm hơn lịch hẹn?",
          ]
        : [
            `Should I track ${flagged[0].name} (${flagged[0].valueText}) at home over the next 2 weeks before our follow-up?`,
            "What specific nutrition or daily habit changes would have the biggest impact on this number?",
            "What warning symptoms mean I should contact your clinic sooner than scheduled?",
          ],
    };
  }

  globalScope.MedPlainEngine = {
    evaluateVitals,
    buildDemoAiSummary,
  };
})(typeof self !== "undefined" ? self : window);
