document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loanForm');
    const resultDiv = document.getElementById('result');
    const button = document.getElementById('predictButton');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // 1. Collect all form data with keys matching your list
        const formData = {
            Loan_ID: document.getElementById('Loan_ID').value,
            Gender: document.getElementById('Gender').value,
            Married: document.getElementById('Married').value,
            Dependents: document.getElementById('Dependents').value,
            Education: document.getElementById('Education').value,
            Self_Employed: document.getElementById('Self_Employed').value,
            ApplicantIncome: parseFloat(document.getElementById('ApplicantIncome').value),
            CoapplicantIncome: parseFloat(document.getElementById('CoapplicantIncome').value),
            LoanAmount: parseFloat(document.getElementById('LoanAmount').value),
            Loan_Amount_Term: parseFloat(document.getElementById('Loan_Amount_Term').value),
            Credit_History: parseFloat(document.getElementById('Credit_History').value),
            Property_Area: document.getElementById('Property_Area').value
        };

        console.log("Form Data Collected:", formData);

        button.textContent = 'Predicting...';
        button.disabled = true;

        // ---------------------------------------------------
        // --- YOUR ML MODEL INTEGRATION GOES HERE ---
        // ---------------------------------------------------
        // Uncomment this section and replace the URL with your actual API endpoint.
        
        /*
        fetch('YOUR_API_ENDPOINT_URL', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            console.log("Prediction from model:", data.prediction);
            displayResult(data.prediction);
        })
        .catch(error => {
            console.error('Error during prediction:', error);
            displayResult('Error'); 
        })
        .finally(() => {
            button.textContent = 'Predict Approval';
            button.disabled = false;
        });
        */

        // --- DUMMY FUNCTION (Remove this when you add your 'fetch' call) ---
        setTimeout(() => { 
            let dummyPrediction = 'Rejected';
            if (formData.Credit_History === 1.0 && formData.ApplicantIncome > 4000) {
                dummyPrediction = 'Approved';
            }
            displayResult(dummyPrediction);
            button.textContent = 'Predict Approval';
            button.disabled = false;
        }, 1000);
        // --- END OF DUMMY FUNCTION ---
    });

    function displayResult(prediction) {
        resultDiv.classList.remove('approved', 'rejected');
        if (prediction === 'Approved') {
            resultDiv.textContent = 'Congratulations! Your loan is likely Approved.';
            resultDiv.classList.add('approved');
        } else if (prediction === 'Rejected') {
            resultDiv.textContent = 'Sorry, your loan is likely Rejected.';
            resultDiv.classList.add('rejected');
        } else {
            resultDiv.textContent = 'An error occurred during prediction. Please try again.';
            resultDiv.classList.add('rejected');
        }
    }
});