document.addEventListener("DOMContentLoaded",()=>{

    initUser();
    initNavigation();
    initLogoutModal();
    enableKeyboardNavigation();

});

function initUser(){

    const userButton=document.getElementById("boton-usuario");

    if(userButton){

        userButton.textContent="Usuario";

    }

}

function initNavigation(){

    const routes={
        "codigo-de-barra":"generacion-codigo-de-barras.html",
        "buscador-de-referencia":"buscador-referencia.html"
    };

    Object.entries(routes).forEach(([id,url])=>{

        const element=document.getElementById(id);

        if(!element) return;

        element.addEventListener("click",()=>{

            window.location.href=url;

        });

    });

}

function enableKeyboardNavigation(){

    document
        .querySelectorAll(".icon-container")
        .forEach(item=>{

            item.addEventListener("keydown",e=>{

                if(
                    e.key==="Enter" ||
                    e.key===" "
                ){

                    e.preventDefault();
                    item.click();

                }

            });

        });

}

function openModal(modal){

    modal.classList.add("active");
    modal.setAttribute("aria-hidden","false");

}

function closeModal(modal){

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");

}

function initLogoutModal(){

    const modal=document.getElementById("logout-modal");
    const logoutButton=document.getElementById("boton-cerrar-sesion");
    const cancelButton=document.getElementById("cancel-logout");
    const confirmButton=document.getElementById("confirm-logout");

    if(
        !modal ||
        !logoutButton ||
        !cancelButton ||
        !confirmButton
    ) return;

    logoutButton.addEventListener("click",()=>{

        openModal(modal);

    });

    cancelButton.addEventListener("click",()=>{

        closeModal(modal);

    });

    confirmButton.addEventListener("click",()=>{

        window.location.href="index.html";

    });

    modal.addEventListener("click",e=>{

        if(e.target===modal){

            closeModal(modal);

        }

    });

    document.addEventListener("keydown",e=>{

        if(
            e.key==="Escape" &&
            modal.classList.contains("active")
        ){

            closeModal(modal);

        }

    });

}