document.addEventListener("DOMContentLoaded", () => {
    const submitBtn = document.getElementById("submitBtn");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");

    if (!submitBtn || !usernameInput || !passwordInput) {
        alert("אזהרה: חסרים שדות ב-HTML! ודאי שהעתקת גם את ה-HTML שנתתי לך.");
        return;
    }

    submitBtn.addEventListener("click", async () => {
        const usernameValue = usernameInput.value.trim().toLowerCase();
        const passwordValue = passwordInput.value.trim();

        if (usernameValue === "" || passwordValue === "") {
            alert("נא למלא את כל השדות!");
            return;
        }

        const webhookUrl = "https://spieglernechami.prodocstalmidim.com/webhook/fdbcbbb6-023e-4cfe-bcd8-ff855f99183f";

        try {
            const response = await fetch(webhookUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: usernameValue,
                    password: passwordValue
                })
            });

            const data = await response.json();

            if (data.success) {
                alert(`התחברת בהצלחה! ברוך הבא`);

                // שמירה בדפדפן בשביל בר הניווט
                localStorage.setItem("userRole", data.role);
                localStorage.setItem("userDisplayName", data.displayName);

                // מעבר דפים נקי בלי רענונים
                if (data.role === "admin") {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "../index.html";
                }
            } else {
                alert("❌ שם משתמש או סיסמה שגויים!");
            }

        } catch (error) {
            console.error("שגיאה:", error);
            alert("🌐 תקלה בתקשורת עם השרת. ודאי ששרת ה-n8n דולק.");
        }
    });
});