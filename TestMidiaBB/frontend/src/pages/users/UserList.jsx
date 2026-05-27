import { useEffect, useState } from "react"

import "./UserList.css"
import { Aside } from "../../components/aside/Aside"
import { Header } from "../../components/header/Header"
import { api } from "../../api/axios"
import { useToast } from "../../contexts/ToastContext"

export default function UserList() {

    const { addToast } = useToast()
    const [usuarios, setUsuarios] = useState([])
    const [busca, setBusca] = useState("")
    const [filtroStatus, setFiltroStatus] = useState("todos")

    const carregarUsuarios = async () => {
        try {
            const response = await api.get("/users/")
            setUsuarios(response.data)
            addToast("Usuários carregados !", "sucesso")
        } catch (error) {
            const mensagem = error.response?.data?.detail || "Erro ao carregar usuários !"
            addToast(mensagem, "erro")
        }
    }

    useEffect(() => {
        carregarUsuarios()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const usuariosFiltrados = usuarios
        .filter(usuario =>
            usuario.nome.toLowerCase().includes(busca.toLowerCase()) ||
            usuario.email.toLowerCase().includes(busca.toLowerCase()) ||
            usuario.perfil.toLowerCase().includes(busca.toLowerCase())
        )
        .filter(usuario => {
            if (filtroStatus === "todos") return true
            if (filtroStatus === "ativo") return usuario.ativo
            if (filtroStatus === "inativo") return !usuario.ativo
        })

    return (
        <div id="midia-container">

            <Aside />

            <main id="midia-main-container">

                <Header />

                <div id="midia-menu-main">

                    <h2>Gestão de usuários</h2>

                    <div className="table-title">
                    </div>

                    <div className="table-filters">

                        <input
                            id="search-users"
                            className="filter-search"
                            type="text"
                            placeholder="Buscar por nome, email ou perfil..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                        <select
                            id="select-users"
                            className="filter-select"
                            value={filtroStatus}
                            onChange={(e) => setFiltroStatus(e.target.value)}
                        >
                            <option value="todos">Todos</option>
                            <option value="ativo">Ativos</option>
                            <option value="inativo">Inativos</option>
                        </select>
                    </div>

                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th className="left-table">ID</th>
                                    <th>NOME</th>
                                    <th>EMAIL</th>
                                    <th>PERFIL</th>
                                    <th className="right-table">STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usuariosFiltrados.map(usuario => (
                                    <tr key={usuario.id}>
                                        <td>{usuario.id}</td>
                                        <td>{usuario.nome}</td>
                                        <td>{usuario.email}</td>
                                        <td>{usuario.perfil}</td>
                                        <td>
                                            <div className={usuario.ativo ? "status-user-ativo" : "status-user-inativo"}>
                                                {usuario.ativo ? "ativo" : "inativo"}
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {usuarios.length === 0 && (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: "center" }}>
                                            Nenhum usuário cadastrado
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    )
}
