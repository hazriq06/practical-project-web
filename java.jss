$(document).ready(function() {
    const $form = $('#registrationForm');
    const $successMsg = $('#successMessage');
    const $modal = $('#validationModal');
    const validationModal = new bootstrap.Modal(document.getElementById('validationModal'));

    $form.on('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();

        if (!this.checkValidity()) {
            validationModal.show();
            $form.addClass('was-validated');
            return;
        }

        const membershipType = $('#membershipType option:selected').val();
        const membershipPrice = $('#membershipType option:selected').data('price');

        localStorage.setItem('membershipType', membershipType);
        localStorage.setItem('membershipPrice', membershipPrice);

        $form.hide();

        $successMsg.fadeIn(800, function() {

            setTimeout(function() {
            }, 3000);
        });


        $('#navigatePaymentBtn').on('click', function() {
            window.location.href = 'payment.html';
        });
    });
});
