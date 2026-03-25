$(document).ready(function(){

    // Add task
    $("#add-btn").on("click", function(){
        let task = $("#task-input").val();

        if(task !== ""){
            $("#task-list").append(`
                <li>
                    <input type="checkbox">
                    <span>${task}</span>
                    <span class="delete">X</span>
                </li>
            `);
            $("#task-input").val("");
        }
    });

    // Delete task
    $(document).on("click", ".delete", function(){
        $(this).parent().remove();
    });

    // Mark complete
    $(document).on("change", "input[type='checkbox']", function(){
        $(this).parent().toggleClass("completed");
    });

});