class OthersSelector {
    constructor(containerSelector, itemSelector = '.other', activeClass = 'active') {
        this.container = document.querySelector(containerSelector);
        this.items = Array.from(this.container.querySelectorAll(itemSelector));
        this.activeClass = activeClass;

        this.init();
    }

    init() {
        this.items.forEach(item => {
            item.addEventListener('click', () => this.setActive(item));
        });
    }

    setActive(selectedItem) {
        this.items.forEach(item => {
            if (item === selectedItem) {
                item.classList.add(this.activeClass);
            } else {
                item.classList.remove(this.activeClass);
            }
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new OthersSelector('.others__wrap');
});
