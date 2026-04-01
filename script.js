const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeBtn = document.getElementById('closeBtn');
const detailsButtons = document.querySelectorAll('.details-btn');

const imageViewer = document.getElementById('imageViewer');
const viewerImage = document.getElementById('viewerImage');
const closeImageViewer = document.getElementById('closeImageViewer');
const galleryItems = document.querySelectorAll('.gallery-item');

detailsButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const title = button.getAttribute('data-title');
        const text = button.getAttribute('data-text');

        modalTitle.textContent = title;
        modalText.textContent = text;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

function closeModal() {
    modal.classList.remove('show');
    if (!imageViewer.classList.contains('show')) {
        document.body.style.overflow = '';
    }
}

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
        const imageSrc = item.getAttribute('data-full') || '';

        viewerImage.src = imageSrc;
        imageViewer.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

function closeViewer() {
    imageViewer.classList.remove('show');
    viewerImage.src = '';
    if (!modal.classList.contains('show')) {
        document.body.style.overflow = '';
    }
}

closeImageViewer.addEventListener('click', closeViewer);

imageViewer.addEventListener('click', (event) => {
    if (event.target === imageViewer) {
        closeViewer();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (imageViewer.classList.contains('show')) {
            closeViewer();
        } else if (modal.classList.contains('show')) {
            closeModal();
        }
    }
});