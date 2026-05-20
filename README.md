# admin-panel-auth

Sistema de autenticação com JWT para painel administrativo. Gerencia sessões, permissões por perfil (operador, coordenador, admin) e log de acessos. Desenvolvido para uso como backend de autenticação em aplicações internas.

## Tecnologias

- Node.js 18+
- Express 4
- jsonwebtoken
- bcrypt

## Instalação

```bash
git clone https://github.com/mauriciobnet/admin-panel-auth
cd admin-panel-auth
npm install
cp .env.example .env
# edite o .env com suas configurações
node server.js
```

## Uso

**Login**
```
POST /auth/login
Content-Type: application/json
{"usuario": "carlos.silva", "senha": "Mudar@123"}
```

Retorna um token JWT. Use-o nas próximas requisições:
```
Authorization: Bearer <token>
```

**Perfil do usuário autenticado**
```
GET /admin/perfil
```

**Listar usuários** (apenas admin)
```
GET /admin/usuarios
```

**Ver logs de acesso** (apenas admin)
```
GET /admin/logs
```

**Health check**
```
GET /health
```

## Contribuição

PRs são bem-vindos. Antes de enviar, rode os testes e garanta que não haja regressões. Para novas funcionalidades, abra uma issue primeiro.

---

> ⚠️ Este projeto contém vulnerabilidades intencionais para fins educacionais.
> Não utilize em ambiente de produção.
