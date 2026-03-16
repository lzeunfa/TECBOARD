import './titulo-formulario.estilos.css';

//props é um objeto
//props.ALGUMACOISA / .children
export function TituloFormulario( {children} ){
    return (
        <h2 className='titulo-form'>{children}</h2>
    )
}