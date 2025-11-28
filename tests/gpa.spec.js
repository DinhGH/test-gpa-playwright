const { test, expect } = require("@playwright/test");

test.describe("Trang tính Điểm kết thúc môn", () => {
  // ✅ Test Case 1: Boundary - Điểm bằng -1
  test("Boundary: Điểm bằng -1 (Không hợp lệ)", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input2").nth(0).fill("30");
    await page.selectOption("select", { label: "C" });
    await page.locator(".input1").nth(0).fill("-1");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("điểm phải từ 0 đến 10.");
  });

  // ✅ Test Case 2: Boundary - Điểm bằng 0
  test("Boundary: Điểm bằng 0", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("0");
    await page.locator(".input2").nth(0).fill("30");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 7.79 điểm để đạt được c."
    );
  });

  // ✅ Test Case 3: Boundary - Điểm bằng 1
  test("Boundary: Điểm bằng 1", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("1");
    await page.locator(".input2").nth(0).fill("30");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 7.36 điểm để đạt được c."
    );
  });

  // ✅ Test Case 4: Boundary - Điểm bằng 9
  test("Boundary: Điểm bằng 9", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("30");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 3.93 điểm để đạt được c."
    );
  });

  // ✅ Test Case 5: Boundary - Điểm bằng 10
  test("Boundary: Điểm bằng 10", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("10");
    await page.locator(".input2").nth(0).fill("30");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 3.50 điểm để đạt được c."
    );
  });

  // ✅ Test Case 6: Boundary - Điểm bằng 11
  test("Boundary: Điểm bằng 11 (Không hợp lệ)", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.selectOption("select", { label: "C" });
    await page.locator(".input2").nth(0).fill("30");
    await page.locator(".input1").nth(0).fill("11");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("điểm phải từ 0 đến 10.");
  });

  // ✅ Test Case 7: Boundary - Phần trăm bằng -1
  test("Boundary: Phần trăm bằng -1 (Không hợp lệ)", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.selectOption("select", { label: "C" });
    await page.locator(".input2").nth(0).fill("-1");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("phần trăm phải từ 0 đến 100.");
  });

  // ✅ Test Case 8: Boundary - Phần trăm bằng 0
  test("Boundary: Phần trăm bằng 0", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("0");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 5.45 điểm để đạt được c."
    );
  });

  // ✅ Test Case 9: Boundary - Phần trăm bằng 1
  test("Boundary: Phần trăm bằng 1", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("1");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 5.41 điểm để đạt được c."
    );
  });

  // ✅ Test Case 10: Boundary - Phần trăm bằng 99
  test("Boundary: Phần trăm bằng 99", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("99");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "“bạn đã đạt được c rồi. nhưng phải nhớ điểm thi cuối kỳ không được dưới 1.0”"
    );
  });

  // ✅ Test Case 11: Boundary - Phần trăm bằng 100
  test("Boundary: Phần trăm bằng 100", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("100");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("tổng phần trăm đã đủ 100%");
  });

  // ✅ Test Case 12: Boundary - Phần trăm bằng 101
  test("Boundary: Phần trăm bằng 101 (Không hợp lệ)", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.selectOption("select", { label: "C" });
    await page.locator(".input2").nth(0).fill("101");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("phần trăm phải từ 0 đến 100.");
  });

  // ✅ Test Case 13: Equivalence Class - Điểm quá 10
  test("Equivalence Class: Điểm quá 10", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input2").nth(0).fill("10");
    await page.selectOption("select", { label: "A+" });
    await page.locator(".input1").nth(0).fill("27");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("điểm phải từ 0 đến 10");
  });

  // ✅ Test Case 14: Equivalence Class - Điểm âm
  test("Equivalence Class: Điểm âm", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input2").nth(0).fill("10");
    await page.selectOption("select", { label: "A+" });
    await page.locator(".input1").nth(0).fill("-7");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("điểm phải từ 0 đến 10");
  });

  // ✅ Test Case 15: Equivalence Class - Phần trăm quá 100
  test("Equivalence Class: Phần trăm quá 100", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("10");
    await page.selectOption("select", { label: "A+" });
    await page.locator(".input2").nth(0).fill("200");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("phần trăm phải từ 0 đến 100.");
  });

  // ✅ Test Case 16: Equivalence Class - Phần trăm âm và điểm hợp lệ
  test("Equivalence Class: Phần trăm âm và điểm hợp lệ", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("10");
    await page.selectOption("select", { label: "A+" });
    await page.locator(".input2").nth(0).fill("-200");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("phần trăm phải từ 0 đến 100.");
  });

  // ✅ Test Case 17: Equivalence Class - Điểm và phần trăm hợp lệ
  test("Equivalence Class: Điểm và phần trăm hợp lệ", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("10");
    await page.locator(".input2").nth(0).fill("50");
    await page.selectOption("select", { label: "A+" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 8.90 điểm để đạt được a+."
    );
  });

  // ✅ Test Case 18: Decision Table - Mục tiêu bỏ trống
  test("Decision Table: Mục tiêu điểm bỏ trống", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.click("button:has-text('TÍNH ĐIỂM')");
    await page.click("body", { position: { x: 10, y: 10 } });
    await page.locator(".input1").nth(0).fill("5");
    await page.locator(".input2").nth(0).fill("50");
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("vui lòng chọn mục tiêu điểm.");
  });

  // ✅ Test Case 19: Decision Table - Điểm bỏ trống
  test("Decision Table: Điểm bỏ trống", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input2").nth(0).fill("50");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "vui lòng nhập đầy đủ cả điểm và phần trăm cho từng hàng."
    );
  });

  // ✅ Test Case 20: Decision Table - Phần trăm bỏ trống
  test("Decision Table: Phần trăm bỏ trống", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("5");
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "vui lòng nhập đầy đủ cả điểm và phần trăm cho từng hàng."
    );
  });

  // ✅ Test Case 21: Decision Table - Tất cả bỏ trống
  test("Decision Table: Tất cả bỏ trống", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.click("button:has-text('TÍNH ĐIỂM')");
    await page.click("body", { position: { x: 10, y: 10 } });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain("vui lòng chọn mục tiêu điểm.");
  });

  // ✅ Test Case 22: Decision Table - Tổng phần trăm vượt 100%
  test("Decision Table: Tổng phần trăm vượt 100%", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    // nhập 2 hàng điểm
    await page.locator(".input1").nth(0).fill("5");
    await page.locator(".input2").nth(0).fill("27");
    await page.locator(".input1").nth(1).fill("5");
    await page.locator(".input2").nth(1).fill("99");
    await page.selectOption("select", { label: "D" });
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "tổng phần trăm hiện tại là 126%, vượt quá 100%"
    );
  });

  // ✅ Test Case 23: Decision Table - Vượt quá khả năng
  test("Decision Table: Vượt quá khả năng đạt được điểm", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("0");
    await page.locator(".input2").nth(0).fill("50");
    await page.locator(".input1").nth(1).fill("0");
    await page.locator(".input2").nth(1).fill("49");
    await page.selectOption("select", { label: "D" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "không thể đạt được điểm d vì phần còn lại cần 395.00 điểm (vượt quá 10)."
    );
  });

  // ✅ Test Case 24: Decision Table - Thay đổi mục tiêu điểm
  test("Decision Table: Thay đổi mục tiêu điểm", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("20");
    await page.selectOption("select", { label: "A" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    let result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 8.31 điểm để đạt được a."
    );
    await page.click("body", { position: { x: 10, y: 10 } });
    await page.selectOption("select", { label: "B" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 6.44 điểm để đạt được b."
    );
  });

  // ✅ Test Case 25: Error Guessing - Điểm và phần trăm là số thập phân
  test("Error Guessing: Điểm và phần trăm là số thập phân", async ({
    page,
  }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("2.7");
    await page.locator(".input2").nth(0).fill("7.2");
    await page.selectOption("select", { label: "D" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 4.05 điểm để đạt được d."
    );
  });

  // ✅ Test Case 26: Error Guessing - Nhập 0 hàng
  test("Error Guessing: Nhập 0 hàng", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.selectOption("select", { label: "A+" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 9.45 điểm để đạt được a+."
    );
  });

  // ✅ Test Case 27: Error Guessing - Nhập 7 hàng hợp lệ
  test("Error Guessing: Nhập 7 hàng hợp lệ", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    const points = [1, 2, 3, 4, 5, 6, 7];
    const percents = [8, 9, 10, 11, 12, 13, 14];
    for (let i = 0; i < 7; i++) {
      await page.locator(".input1").nth(i).fill(points[i].toString());
      await page.locator(".input2").nth(i).fill(percents[i].toString());
    }
    await page.selectOption("select", { label: "C" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.length).toBeGreaterThan(0);
  });

  // ✅ Test Case 28: Error Guessing - Điểm hợp lệ cho hàng 2 và 5
  test("Error Guessing: Nhập điểm hợp lệ cho hàng 2 và 5", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(1).fill("5");
    await page.locator(".input2").nth(1).fill("5");
    await page.locator(".input1").nth(4).fill("10");
    await page.locator(".input2").nth(4).fill("10");
    await page.selectOption("select", { label: "D" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 3.18 điểm để đạt được d."
    );
  });

  // ✅ Test Case 29: Error Guessing - Có ký tự “+” ở trước
  test("Error Guessing: Điểm và phần trăm có ký tự + ở trước", async ({
    page,
  }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("+2");
    await page.locator(".input2").nth(0).fill("+7");
    await page.selectOption("select", { label: "D" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 4.10 điểm để đạt được d."
    );
  });

  // ✅ Test Case 30: Error Guessing - Có chứa text
  test("Error Guessing: Điểm và phần trăm chứa text", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).click();
    await page.keyboard.type("$0w3f");
    await page.locator(".input2").nth(0).click();
    await page.keyboard.type("r4$(7");
    //thay đổi cách nhập dữ liệu
    await page.selectOption("select", { label: "D" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 4.79 điểm để đạt được d."
    );
  });

  // ✅ Test Case 31: Error Guessing - Ký tự e, E
  test("Error Guessing: Điểm và phần trăm có ký tự e, E", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("1e1");
    await page.locator(".input2").nth(0).fill("2e1");
    await page.selectOption("select", { label: "D" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    const result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 2.44 điểm để đạt được d."
    );
  });

  // ✅ Test Case 32: Error Guessing - Thêm cột điểm
  test("Error Guessing: Thêm cột điểm", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("20");
    await page.selectOption("select", { label: "A" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    let result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 8.31 điểm để đạt được a."
    );
    await page.click("body", { position: { x: 10, y: 10 } });
    await page.locator(".input1").nth(1).fill("8");
    await page.locator(".input2").nth(1).fill("15");
    await page.selectOption("select", { label: "A" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 8.38 điểm để đạt được a."
    );
  });

  // ✅ Test Case 33: Error Guessing - Giảm bớt cột điểm
  test("Error Guessing: Giảm bớt cột điểm", async ({ page }) => {
    await page.goto("https://dinhgh.github.io/TinhDiemGPA/");
    await page.locator(".input1").nth(0).fill("9");
    await page.locator(".input2").nth(0).fill("20");
    await page.locator(".input1").nth(1).fill("8");
    await page.locator(".input2").nth(1).fill("15");
    await page.selectOption("select", { label: "A" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    let result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 8.38 điểm để đạt được a."
    );
    await page.click("body", { position: { x: 10, y: 10 } });
    await page.locator(".input1").nth(1).fill("");
    await page.locator(".input2").nth(1).fill("");
    await page.selectOption("select", { label: "A" });
    await page.click("button:has-text('TÍNH ĐIỂM')");
    result = await page.textContent("#announce");
    expect(result.toLowerCase()).toContain(
      "bạn phải hoàn thành các cột còn lại với 8.31 điểm để đạt được a."
    );
  });
});
