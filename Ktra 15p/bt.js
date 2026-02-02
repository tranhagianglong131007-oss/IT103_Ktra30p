let n = Number(prompt("Nhập số nguyên n"));

if (n % 2 === 0) {
    console.log(`So ${n} la so chan`);

} else {
    console.log(`So ${n} la so le`);
}

if (n > 0) {
    console.log(`So ${n} la so duong`);

} else if (n < 0) {
    console.log(`So ${n} la so am`);

} else {
    console.log(`So ${n} bang 0`);
}

if (n > 0) {
    for (let i = 0; i <= n; i++) {
        console.log(`cac so tu 1 den ${i} la `);
        break;
    }
} else {
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}
