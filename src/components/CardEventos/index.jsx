import './card-eventos.estilos.css';

export function CardEvento( {evento} ){

    return (
        <div className='card-evento'>

            <img src={evento.capa} alt={evento.titulo}/>

            <div className="corpo">

                <p className="tag">
                    {evento.tema}
                </p>

                <p className='data'>
                    {evento.data}
                </p>

                <h4 className="titulo">
                    {evento.titulo}
                </h4>

            </div>

        </div>
    )
}