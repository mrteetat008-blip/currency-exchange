// URL API
const API_URL = "https://v6.exchangerate-api.com/v6/c2eadd87710fc2ab7568bfd1/latest/USD";

// สกุลเงิน + URL รูปธนบัตร (ไม่ต้องใส่อัตราแลกเปลี่ยนเองแล้ว)
const currencies = {
    USD: { image: "https://cdn.corporatefinanceinstitute.com/assets/united-states-dollar-usd.jpeg" },
    EUR: { image: "https://lacurrency.com/wp-content/uploads/2020/06/EUR-2013-2019-10-note-front.png" },
    THB: { image: "https://lacurrency.com/wp-content/uploads/2022/06/2022-Polimer-20THB-Thai-Baht-front.png" },
    JPY: { image: "https://lacurrency.com/wp-content/uploads/2024/08/2024-1000-JPY-Japanese-Yen-note-front.jpg" },
    KRW: { image: "https://lacurrency.com/wp-content/uploads/2020/11/2006-2009-1000-KRW-Korean-South-Won-note-front.png" },
    AUD: { image: "https://lacurrency.com/wp-content/uploads/2020/08/2016-2019-10-AUD-%E2%80%93-Australian-Dollar-note-front.png" },
    CAD: { image: "https://lacurrency.com/wp-content/uploads/2020/12/2018-10-CAD-Canadian-Dollar-note-front.png" },
    CNY: { image: "https://lacurrency.com/wp-content/uploads/2020/06/2015-2019-10-CNY-note-front.png" },
    INR: { image: "https://lacurrency.com/wp-content/uploads/2020/11/2016-2019-Mahatma-Gandhi-New-Issues-10-INR-Indian-Rupee-note-front.png" },
    SGD: { image: "https://lacurrency.com/wp-content/uploads/2020/07/2006-2020-10-SGD-Singapore-Dollar-Polymer-Note-front-.png" }
};

const fromSelect = document.getElementById('fromCurrency');
const toSelect = document.getElementById('toCurrency');
const fromAmount = document.getElementById('fromAmount');
const toAmount = document.getElementById('toAmount');
const fromDisplay = document.getElementById('fromDisplay');
const toDisplay = document.getElementById('toDisplay');
const convertBtn = document.getElementById('convertBtn');

// เพิ่ม option ลงใน select
for (let code in currencies) {
    fromSelect.innerHTML += `<option value="${code}">${code}</option>`;
    toSelect.innerHTML += `<option value="${code}">${code}</option>`;
}

// โหลดอัตราแลกเปลี่ยนจาก API
let exchangeRates = {};

async function loadRates() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        exchangeRates = data.conversion_rates;
        console.log("อัตราแลกเปลี่ยนล่าสุด:", exchangeRates);
    } catch (err) {
        alert("โหลดข้อมูลอัตราแลกเปลี่ยนไม่สำเร็จ ❌");
        console.error(err);
    }
}
loadRates();

// ฟังก์ชันแสดงรูปธนบัตร
function showCurrency(displayDiv, currencyCode) {
    displayDiv.innerHTML = "";
    const img = document.createElement("img");
    img.src = currencies[currencyCode].image;
    img.className = "currency-image";
    displayDiv.appendChild(img);
}

// ฟังก์ชันแปลงค่า (ใช้ API)
function convertCurrency(amount, from, to) {
    const fromRate = exchangeRates[from];
    const toRate = exchangeRates[to];
    return (amount / fromRate) * toRate;
}

// ปุ่มแปลงค่า
convertBtn.addEventListener('click', () => {
    const amount = parseFloat(fromAmount.value);
    const from = fromSelect.value;
    const to = toSelect.value;

    if (isNaN(amount) || amount <= 0) {
        alert("กรุณาใส่จำนวนเงินที่ถูกต้องมากกว่า 0");
        return;
    }

    if (!exchangeRates[from] || !exchangeRates[to]) {
        alert("ยังโหลดข้อมูลอัตราแลกเปลี่ยนไม่เสร็จ กรุณาลองใหม่อีกครั้ง");
        return;
    }

    showCurrency(fromDisplay, from);
    showCurrency(toDisplay, to);

    const converted = convertCurrency(amount, from, to);
    animateValue(toAmount, 0, converted, 800);
});

// ฟังก์ชันแอนิเมชันตัวเลข
function animateValue(obj, start, end, duration) {
    start = Number(start) || 0;
    end = Number(end) || 0;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.value = (progress * (end - start) + start).toFixed(2);
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}
