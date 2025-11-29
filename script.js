function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user.length < 1 || pass.length < 1) {
        alert("الرجاء إدخال المعلومات");
        return;
    }

    // حفظ الاسم مؤقتاً في المتصفح
    localStorage.setItem("user", user);

    // نقل لصفحة البروفايل
    window.location.href = "profile.html";
}

window.onload = function() {
    if (document.getElementById("name")) {
        let name = localStorage.getItem("user");
        document.getElementById("name").innerText = name || "زائر";
    }
}