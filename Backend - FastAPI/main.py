from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from starlette.status import HTTP_200_OK, HTTP_201_CREATED, HTTP_204_NO_CONTENT
from model.usuario_connection import UsuarioConnection
from schema.usuario_schema import UsuarioSchema

origins = [
    "http://localhost:5173"
]

app = FastAPI()

app. add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    #allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

conn = UsuarioConnection()

@app.get("/ping")
def ping():
    return {"ok": True}

@app.get("/api/usuario/usuarios", status_code=HTTP_200_OK)
def root():  
    items = []
    for data in conn.read_usuario():
        dictionary = {}
        dictionary["id"] = data[0]
        dictionary["usuario"] = data[1]
        dictionary["nombre"] = data[2]
        dictionary["apellido"] = data[3]
        dictionary["correo"] = data[4]
        dictionary["contrasenia"] = data[5]
        items.append(dictionary)
    return items

@app.post("/api/usuario/insert", status_code=HTTP_201_CREATED)
def insert_usuario(user_data: UsuarioSchema):
    data = user_data.dict()
    data.pop("id")
    conn.insert_usuario(data)

    return Response(status_code=HTTP_201_CREATED)

@app.get("/api/usuario/{id}", status_code=HTTP_200_OK)
def filtrar_usuario(id: str):
    data = conn.filtrar_usuario(id)
    if data:
        dictionary = {}
        dictionary["id"] = data[0]
        dictionary["usuario"] = data[1]
        dictionary["nombre"] = data[2]
        dictionary["apellido"] = data[3]
        dictionary["correo"] = data[4]
        dictionary["contrasenia"] = data[5]
        return dictionary
    return {"message": "Usuario no encontrado"}

@app.delete("/api/usuario/delete/{id}", status_code=HTTP_204_NO_CONTENT)
def delete_usuario(id: str):
    conn.delete_usuario(id)
    return Response(status_code=HTTP_204_NO_CONTENT)

@app.put("/api/usuario/update/{id}", status_code=HTTP_204_NO_CONTENT)
def update_usuario(user_data: UsuarioSchema, id: str):
    data = user_data.dict()
    data["id"] = id
    conn.update_usuario(data)
    return Response(status_code=HTTP_204_NO_CONTENT)
