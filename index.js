setInterval(() => {
    console.log("Salom");
}, 1000);

    function openDoor() {
        let d = document.getElementById('door');
        d.style.transform = d.style.transform === 'rotateY(90deg)' ? 'rotateY(0deg)' : 'rotateY(90deg)';
    }