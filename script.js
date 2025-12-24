// Scroll to section function
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Prebook alert
function prebookAlert(model) {
    alert(`You are prebooking ${model}. Please fill the form below.`);
}

// Handle prebook form submission
document.getElementById('prebookForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const model = document.getElementById('model').value;
    alert(`Thank you ${name}! Your prebooking for ${model} has been received. We will contact you at ${email}.`);
    this.reset();
});
