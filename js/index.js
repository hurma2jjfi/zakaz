class StarRating {
    constructor(containerSelector, activeClass = 'active') {
        this.container = document.querySelector(containerSelector);
        this.stars = Array.from(this.container.querySelectorAll('span'));
        this.activeClass = activeClass;
        this.currentRating = 0;

        this.init();
    }

    init() {
        this.stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                this.setRating(index + 1);
            });

            star.addEventListener('mouseenter', () => {
                this.highlightStars(index + 1);
            });
        });

        this.container.addEventListener('mouseleave', () => {
            this.highlightStars(this.currentRating);
        });
    }

    setRating(rating) {
        this.currentRating = rating;
        this.highlightStars(rating);
        console.log(`Рейтинг установлен: ${rating}`);
    }

    highlightStars(rating) {
        this.stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add(this.activeClass);
            } else {
                star.classList.remove(this.activeClass);
            }
        });
    }
}


const rating = new StarRating('.stars');
