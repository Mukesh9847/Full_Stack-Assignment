
let count = 0; e

// 'const' declares a variable that cannot be reassigned
const colors = ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b']; // Used in color changer


// Function expression assigned to an event listener
document.getElementById('change-text-btn').addEventListener('click', function() {
    // This function changes text content when the button is clicked
    document.getElementById('demo-text').textContent = 'The text has been changed with JavaScript!';
});

// Another function expression for incrementing
document.getElementById('increment-btn').addEventListener('click', function() {
    count++;
    document.getElementById('counter').textContent = count;
});

// Function expression for decrementing
document.getElementById('decrement-btn').addEventListener('click', function() {
    count--;
    document.getElementById('counter').textContent = count;
});

// Arrow function used in fetch API
document.getElementById('fetch-data-btn').addEventListener('click', function() {
    fetch('https://jsonplaceholder.typicode.com/users/1')
        .then(response => response.json()) // Arrow function
        .then(data => { // Another arrow function
            document.getElementById('user-data').innerHTML = `
                <div class="card">
                    <div class="card-header">User Data</div>
                    <div class="card-body">
                        <p><strong>Name:</strong> ${data.name}</p>
                        <p><strong>Email:</strong> ${data.email}</p>
                        <p><strong>Website:</strong> ${data.website}</p>
                        <p><strong>Company:</strong> ${data.company.name}</p>
                    </div>
                </div>
            `;
        })
        .catch(error => { // Arrow function for error handling
            document.getElementById('user-data').innerHTML = `
                <div class="alert alert-danger">Error fetching data: ${error.message}</div>
            `;
        });
});

/*
 * CONDITIONALS
 * Conditionals are used to perform different actions based on different conditions
 */
// Simple animation on scroll - uses conditional (if statement)
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Conditional statement: if the element is intersecting (visible)
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
            }
        });
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transition = 'opacity 0.5s ease-in-out';
        observer.observe(element);
    });
});

/*
 * LOOPS
 * Loops are used to execute the same block of code multiple times
 */
// Additional interactive examples - uses forEach loop
document.addEventListener('DOMContentLoaded', function() {
    // Color changer example
    let colorIndex = 0;
    
    const colorChangerBtn = document.createElement('button');
    colorChangerBtn.textContent = 'Change Theme Color';
    colorChangerBtn.className = 'btn btn-secondary mb-4';
    colorChangerBtn.style.marginRight = '10px';
    
    colorChangerBtn.addEventListener('click', function() {
        document.documentElement.style.setProperty('--primary-color', colors[colorIndex]);
        colorIndex = (colorIndex + 1) % colors.length; // Loop through colors
    });
    
    document.querySelector('#css').appendChild(colorChangerBtn);
    
    // Local storage example
    const savePrefBtn = document.createElement('button');
    savePrefBtn.textContent = 'Save Current Theme';
    savePrefBtn.className = 'btn btn-outline-secondary mb-4';
    
    savePrefBtn.addEventListener('click', function() {
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
        localStorage.setItem('themeColor', primaryColor);
        alert('Theme preference saved!');
    });
    
    document.querySelector('#css').appendChild(savePrefBtn);
    
    // Conditional statement: check if saved preference exists
    const savedColor = localStorage.getItem('themeColor');
    if (savedColor) {
        document.documentElement.style.setProperty('--primary-color', savedColor);
    }
});

// Additional examples of loops (not in original code)
function demonstrateLoops() {
    // For loop example
    console.log("For loop example:");
    for (let i = 0; i < 5; i++) {
        console.log("Iteration " + i);
    }
    
    // While loop example
    console.log("While loop example:");
    let i = 0;
    while (i < 3) {
        console.log("Count: " + i);
        i++;
    }
    
    // ForEach loop example (used with arrays)
    console.log("ForEach loop example:");
    colors.forEach(function(color, index) {
        console.log("Color " + index + ": " + color);
    });
}

// Call the function to demonstrate loops
demonstrateLoops();