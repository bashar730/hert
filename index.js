const heart = document.getElementById('heart');
const thanks = document.getElementById('thanks-message');

heart.addEventListener('click', function(e) {
    // Show thanks message
    thanks.style.display = 'block';
    setTimeout(() => {
        thanks.style.display = 'none';
    }, 3000);

    // Heart animation effect
    const spanEI = document.createElement('span');
    spanEI.style.left = heart.style.left || '50%';
    spanEI.style.top = heart.style.top || '50%';
    const size = Math.random() * 100 + 50;
    spanEI.style.width = size + 'px';
    spanEI.style.height = size + 'px';
    document.body.appendChild(spanEI);
    setTimeout(() => { spanEI.remove(); }, 3000);
});
