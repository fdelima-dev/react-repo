import { useState, useEffect } from "react"

const Repo = () => {
    const [repo, setRepo] = useState(['']);
    const [carregarPagina, setCarregarPagina] = useState(true);

    useEffect(() =>{
        fetch('https://api.github.com/users/fdelima-dev/repos')
        .then(res => res.json())
        .then(resJson => {
            setTimeout(() =>{
                setRepo(resJson);
                setCarregarPagina(false);
            }, 3000)
        })
    })

    return(
        <div>
            {
                carregarPagina && (
                    <h1>Carregando...</h1>
                )
            }
            <ul>
                {repo.map(repositorio =>(
                    <li key={repositorio.id}>
                        <b>Nome:</b> {repositorio.name}
                        <b>Language:</b>{repositorio.language}
                        <a href={repositorio.html_url}>Github links</a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Repo