document.addEventListener('DOMContentLoaded', () => {
    // View Toggle Code
    const viewBtns = document.querySelectorAll('.view-btn');
    const productGrid = document.querySelector('.product-grid');

    if (viewBtns.length && productGrid) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                viewBtns.forEach(b => b.classList.remove('active'));
                // Add active to clicked
                btn.classList.add('active');

                // Check icon to decide view
                const icon = btn.querySelector('i');
                if (icon.classList.contains('fa-list')) {
                    productGrid.classList.add('list-view');
                } else {
                    productGrid.classList.remove('list-view');
                }
            });
        });
    }
});
