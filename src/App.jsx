import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'
import { getcharacters } from './api/character'

function App() {
  const [conteudo, setConteudo] = useState(<p>Carregando...</p>)

  useEffect(() => {
    async function transformaEmLista() {
      try {
        const todosDogs = await getcharacters()

        const lista = todosDogs.map(dog => (
          <div className='card char' key={dog.id}>
            <img src={dog.reference_image_id} alt={`Foto de ${dog.name}`} />
            <h2>{dog.name}</h2>
            <div className='char-info'>
              <span><b>Espécie:</b> {dog.species}</span>
              <span><b>Gênero:</b> {dog.gender}</span>
            </div>
            <h5><b>Status:</b> {dog.status}</h5>
          </div>
        ))

        setConteudo(lista)
      } catch (error) {
        console.error('Erro ao carregar personagens:', error)
        setConteudo(<p>Erro ao carregar conteúdo.</p>)
      }
    }

    transformaEmLista()
  }, [])

  return (
    <>
      <Header />
      <main>
        <div className='lista-principal'>
          {conteudo}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
