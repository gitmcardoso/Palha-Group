$(document).ready(function() {
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();

        let activeSectionIndex = 0;

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1');
        }

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop+ section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        })

        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    })

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%'
    })
});

const containerE1 = document.getElementById('container')
const leftE1 = document.getElementById('left');
const rightE1 = document.getElementById('right');

const userEmailE1 = document.getElementById('user-email');
const invalidEmailE1 = document.getElementById('invalid-email');
const emailInput = document.getElementById('email');
const submitBtnE1 = document.getElementById('submit-btn');

const confirmedMessageE1 = document.getElementById('confirmed-message');
const dismissMessageE1 = document.getElementById('dismiss-message');

function formSuccess(){
    confirmedMessageE1.classList.add('active');
    containerE1.classList.add('success');
    leftE1.style.display = 'none';
    rightE1.style.display = 'none';
}

function validateEmail(email){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

submitBtnE1.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if(validateEmail(email)){
        formSuccess();
        userEmailE1.innerHTML = email;
        emailInput.value = '';

        invalidEmailE1.classList.remove('active');
        emailInput.classList.remove('active');
    }
    else{
        invalidEmailE1.classList.add('active');
        emailInput.classList.add('active');
    }
});

dismissMessageE1.addEventListener('click', () =>{
    leftE1.style.display = 'block';
    rightE1.style.display = 'block';
    containerE1.classList.remove('success');
    confirmedMessageE1.classList.remove('active');
});


const toastTrigger = document.getElementById('liveToastBtn')
const toastLiveExample = document.getElementById('liveToast')

if (toastTrigger) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample)
  toastTrigger.addEventListener('click', () => {
    toastBootstrap.show()
  })
}