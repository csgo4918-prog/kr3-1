var inputField = document.getElementById('taskInput');
var listContainer = document.getElementById('taskList');


inputField.onkeydown = function(event) {
    if (event.key === 'Enter' && inputField.value.trim() !== "") {
        addNewTask(inputField.value);
        inputField.value = ""; 
    }
};

function addNewTask(text) {
    var li = document.createElement('li');
    li.className = 'item';
    
    li.innerHTML = `
        <div class="check-mark"></div>
        <span class="text-node">${text}</span>
        <span class="remove-item">✕</span>
    `;

    
    li.onclick = function() {
        li.classList.toggle('done');
    };

    
    var delBtn = li.querySelector('.remove-item');
    delBtn.onclick = function(e) {
        e.stopPropagation(); 
        li.remove();
    };


    var textSpan = li.querySelector('.text-node');
    textSpan.ondblclick = function(e) {
        e.stopPropagation();
        var oldText = textSpan.innerText;
        var editInput = document.createElement('input');
        
        editInput.className = 'edit-box';
        editInput.value = oldText;
        
        li.replaceChild(editInput, textSpan);
        editInput.focus();

        
        function finish() {
            if (editInput.value.trim() !== "") {
                textSpan.innerText = editInput.value;
            }
            if (li.contains(editInput)) {
                li.replaceChild(textSpan, editInput);
            }
        }

        editInput.onkeydown = function(ev) {
            if (ev.key === 'Enter') finish();
            if (ev.key === 'Escape') li.replaceChild(textSpan, editInput);
        };
        
        editInput.onblur = finish;
    };

    listContainer.appendChild(li);
}