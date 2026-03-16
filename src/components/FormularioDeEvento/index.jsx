import './formulario-de-evento.estilos.css';
import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { Label } from "../Label";
import { TituloFormulario } from "../TituloFormulario";
import { ListaSuspensa } from '../ListaSuspensa';
import { Botao } from '../Botao';
import axios from 'axios';

export function FormularioDeEvento( { temas, aoSubmeter } ) {

    const url = import.meta.env.VITE_URL_EVENTOS;

    async function aoFormSubmetido(formData){
        console.log('opa enviou', formData);

        const temaEncontrado = temas.find(function (item) {
            return item.id == formData.get('temaEvento');
        });

        const evento = {
            capa: formData.get('capa'),
            tema: temaEncontrado.nome,
            data: new Date(formData.get('dataEvento')+ 'T00:00').toLocaleDateString('pt-BR'),
            titulo: formData.get('nomeEvento')
        }

        const response = await axios.post(url, evento);

        aoSubmeter(evento);

    }

    return (

    <form className='form-evento' action={aoFormSubmetido}>

        
        <TituloFormulario>
        Preencha para criar um evento:
        </TituloFormulario>

        <div className="campos">

            <CampoDeFormulario>

            <Label htmlFor='nomeEvento'>Qual o nome do evento?</Label>
            <CampoDeEntrada type="text" id='nomeEvento' name='nomeEvento' placeholder='Summer dev hits'/>

            </CampoDeFormulario>

            <CampoDeFormulario>

            <Label htmlFor='capa'>Qual o endereço da imagem de capa?</Label>
            <CampoDeEntrada type="text" id='capa' name='capa' placeholder='http://...'/>

            </CampoDeFormulario>

            <CampoDeFormulario>

            <Label htmlFor='dataEvento'>Data do evento</Label>
            <CampoDeEntrada type="date" id='dataEvento' name='dataEvento' placeholder='Summer dev hits'/>

            </CampoDeFormulario>

            <CampoDeFormulario>

            <Label htmlFor='temaEvento'>Tema do evento</Label>
            <ListaSuspensa id='temaEvento' name='temaEvento' itens={temas}>
                
            </ListaSuspensa>

            </CampoDeFormulario>
            
        </div>

        <div className="acoes">
            <Botao>Criar evento</Botao>
        </div>

    </form>

    )

}