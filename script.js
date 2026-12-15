
// =====================================
// LOST IN SUJOOD - JAVASCRIPT
// =====================================

// MOBILE MENU

function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// CLOSE MENU AFTER CLICK

document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navbar").classList.remove("active");
    });
});

// DIGITAL TASBEEH

let count = 0;

function increaseCount() {
    count++;
    document.getElementById("count").textContent = count;

    if (navigator.vibrate) {
        navigator.vibrate(40);
    }
}

// RESET TASBEEH

function resetCount() {
    count = 0;
    document.getElementById("count").textContent = count;
}
