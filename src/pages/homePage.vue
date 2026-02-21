<template>
    {{ title }}
    
    <!-- <button @click="loadTitle"> кнопка
        Zagruzit dannye
    </button> -->
    <table>
        <tr>
            <td>ID</td>
            <td>Имя</td>
            <td>Фамилия</td>
            <td>Возраст</td>
            <td>Действия</td>
        </tr>
        <tr
            v-for="user in users" 
            :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.firstname }}</td>
            <td>{{ user.secondname }}</td>
            <td>{{ user.age }}</td>
            <td>
                <button @click="editUser(user)"
                >✏️</button>
                <button @click="deleteUser(user.id)"
                >❌</button>
            </td>
        </tr>
    </table>
    
    <form>
        <input 
            type="text" 
            placeholder="Имя" 
            v-model="firstname" />
        <input 
            type="text" 
            placeholder="Фамилия" 
            v-model="secondname" />
        <input 
            type="number" 
            placeholder="Возраст" 
            v-model ="age" />
        <button @click.prevent="addUser">Создать пользователя</button>
        <button v-if="current" @click.prevent="updateUser"
        >Обновить пользователя</button>
    </form>
</template>

<script>
import axios from 'axios';
    export default {
        data() {
            return {
                title: '',
                id: '',
                users: [],
                current: null,
                firstname: '',
                secondname: '',
                age: null
            }
        },

        mounted() {
            this.loadTitle();
        },

        methods: {
            async loadTitle() {
                const result = await axios.get('http://mysql.be-main/index.php')
                this.title = result.data.title
                this.users = result.data.users
            },
            async addUser() {
                const result = await axios.post('http://mysql.be-main/index.php',{
                    firstname: this.firstname,
                    secondname: this.secondname,
                    age: this.age
                })
                this.firstname = '';
                this.secondname = '';
                this.age = null;
                this.loadTitle();
            },

            clearForm() {
                this.current = null;
                this.firstname = '';
                this.secondname = '';
                this.age = null;
            },

            editUser(user) {
                this.firstname = user.firstname;
                this.secondname = user.secondname;
                this.age = user.age;
                this.current = user.id;
            },
            async deleteUser(id) {
                if(confirm('Вы уверены?')) {
                    await axios.delete(`http://mysql.be-main/index.php?id=` + id);
                    this.loadTitle();
                }
            },
                async updateUser() {
                    await axios.put(`http://mysql.be-main/index.php`, {
                        id: this.current,
                        firstname: this.firstname,
                        secondname: this.secondname,
                        age: this.age
                    });
                this.clearForm();
                this.loadTitle();
            },
        },
    }

</script>

<style scoped>
    button {
        margin: 10px;
        padding: 10px;
        color: rgb(255, 255, 255);
        background-color: rgb(46, 163, 0);
        border-radius: 10px;
        font-size: 12px;
    } 

    table {
        border-collapse: collapse;
        background-color: rgb(179, 212, 255);
    }

    td {
        border: 1px solid black;
        padding: 5px;
        font-size: 16px;
        font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    }

</style>