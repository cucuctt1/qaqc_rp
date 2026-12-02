# BÁO CÁO HIỆU NĂNG JMETER — FINAL VERIFICATION

- Commit `5fb5ba6` không thay đổi kể từ Round 2; toàn bộ tệp bằng chứng JMeter Round 2 (`recovery_10vu.jtl`, `reference_10vu.jtl`, `jmeter_r2_summary.json`) đã qua kiểm toán SHA-256 nguyên vẹn:
  - Recovery: `150` samples, Avg **`20.0 ms`**, p50 **`19 ms`**, p95 **`46 ms`**, Max **`68 ms`**, Error **`0.00%`**.
  - Reference: `150` samples, Avg **`17.5 ms`**, p50 **`16 ms`**, p95 **`36 ms`**, Max **`82 ms`**, Error **`0.00%`**.
  - Cải thiện **`-92.7%`** độ trễ trung bình so với Legacy Round 1 (`275.0 ms`).
