            window.addEventListener("scroll", function () {
                let header = document.getElementById("mainHeader");
                if (window.scrollY > 50) {   // 50px scroll ke baad sticky hoga
                    header.classList.add("sticky");
                } else {
                    header.classList.remove("sticky");
                }
            });
        


    window.addEventListener('scroll', () => {
        const banner = document.querySelector('.floating-banner');
        
        // Calculate scroll position
        const scrollTop = window.scrollY || window.pageYOffset;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        
        // Show banner if scrolled down but not at bottom
        if (scrollTop > 100 && (scrollTop + windowHeight < docHeight - 50)) {
            banner.classList.remove('hide');
        } else {
            banner.classList.add('hide');
        }
    });
