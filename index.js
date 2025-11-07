$(document).ready(function() {
    
    //Acción al hacer clic en el botón
    $('#btn-dark').on('click', function() {
        //Añade la clase .dark-mode al body
        $('body').addClass('dark-mode');
        
        //Cambia la imagen
        $('#main-image').attr('src', 'img/Maliketh.png');
        
        //Cambia los temas de la barra y la tabla
        $('nav.navbar').attr('data-bs-theme', 'dark');
        $('table.table').addClass('table-dark');
    });
    
    //Acción al hacer clic
    $('#btn-light').on('click', function() {
        //Elimina la clase .dark-mode del body
        $('body').removeClass('dark-mode');
        
        //Pone todo como originalmente
        $('#main-image').attr('src', 'img/Gurranq.png');
        $('nav.navbar').attr('data-bs-theme', 'light');
        $('table.table').removeClass('table-dark');
    });

});
