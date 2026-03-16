import './App.css'
import {FormularioDeEvento} from './components/FormularioDeEvento'
import { Tema } from './components/Tema';
import { Banner } from './components/Banner';
import { CardEvento } from './components/CardEventos';
import { useEffect, useState } from 'react';
import axios from 'axios';

// no react, componentes são FUNÇÕES

function App() {

  const url = import.meta.env.VITE_URL_EVENTOS;

  console.log(url);

  const temas = [
    {id: 1, nome: 'front-end'},
    {id: 2, nome: 'back-end'},
    {id: 3, nome: 'devops'},
    {id: 4, nome: 'inteligência artificial'},
    {id: 5, nome: 'data science'},
    {id: 6, nome: 'cloud'}
  ];

  const [eventos, setEventos] = useState([]);

  useEffect(()=>{
    async function getEventos(){

      try{
        const response = await axios.get(url);
        setEventos(response.data);

      }catch(error){
        console.log('Erro ao buscar api de eventos:', error);
      }
    }

    getEventos();
  }, []);

  function adicionarEvento(evento){
    setEventos([...eventos,evento]);
  }

  return (

    <main>

      <header>

        <img src="/logo.png" alt="" />

      </header>

      <Banner/>

      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento}/>

      <section className='container'>

        {temas.map(function (item){

          if(!eventos.some(function(evento){
            return evento.tema == item.nome;
          })){
            return null;
          }

          const eventosDoTema = eventos.filter(function(evento){
            return evento.tema == item.nome;
          })

          return (

            <section className='areaCards' key={item.id}>
              <Tema tema={item}/>

              <div className="eventos">

                {eventosDoTema.map(function (evento,index){
                  return(<CardEvento evento={evento} key={evento.id ?? index}/>)
                })}

              </div>
              
            </section>

          )

      })}

      </section>

    </main>

  )

}
export default App