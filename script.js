// Get all tabs button
const tabs = document.querySelectorAll('.tab');

// Get all content panels 
const tabContents = document.querySelectorAll('.tab-content');

// Add click event listener to each tab button
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // 1. Remove "active" class form all the tabs (deactivate all)
        tabs.forEach(t => t.classList.remove('active'));

        // 2. Remove all "active" class from all content panels(hide all)
        tabContents.forEach(content => content.classList.remove('active'));

        // 3. Add "active" class to the clicked tab (Highlight it)
        tab.classList.add('active');
    })
})