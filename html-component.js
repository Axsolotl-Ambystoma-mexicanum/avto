class HeaderComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header class="header">
            <div class="container">
                <a href="/"><img class="header-logo" src="" alt="АвтоДляровныхПацанов"></a>
                    <nav class="header-menu">
                        <ul class="header-list">
                            <li class="header-list-item"><a class="header-list-link" href="./index.html">Главная</a></li>
                            <li class="header-list-item"><a class="header-list-link" href="./catalog.html">Каталог</a></li>
                            <li class="header-list-item"><a class="header-list-link" href="">О нас</a></li>
                        </ul>
                    </nav>      
                <div class=""><a href="./location-map.html">Расположение</a></div>
            </div>
        </header>
        `;
    }
}




class FooterComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <footer class="footer">
        <div class="footer-text">
            Производитель Changan — один из крупнейших автомобилестроительных концернов в Китае. Каждая машина сходит с конвейера, проходя более 4500 тестов по 15 разным направлениям. Автомобиль Changan — это плод совместной работы инженеров-проектировщиков из Японии, отвечающих за интерьер, Великобритании, разрабатывающих двигатели и КПП, США, оборудующих электроникой и Италии, создающих дизайн кузова. Машины Changan — сбалансированное сочетание надежности, безопасности и производительности с привлекательными ценами. В переводе название марки буквально означает «надежность, проверенная временем».
        </div>
        <span class="footer-line"></span>
        <div class="footer-info">
            Изложенная на данном сайте информация носит ознакомительный характер не является публичной офертой, определяемой положениями статей 435 и 437 Гражданского Кодекса Российской Федерации. Подробности актуальных предложений доступны в салонах официальных дилеров CHANGAN. Указанные на сайте цены, комплектации и технические характеристики, а также условия гарантии могут быть изменены в любое время без специального уведомления. Внешний вид товара, включая цвет, могут отличаться от представленных на фотографиях. Товар сертифицирован.
        </div>
    </footer>
        `;
    }
}

// Регистрируем компонент
customElements.define('site-header', HeaderComponent);
customElements.define('site-footer', FooterComponent);