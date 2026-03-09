<template>
<div class="addContactsWrapper">
     <form @submit.prevent="addContact" >
        <div class="row">
            <div class="col-12">
                Add New Contact
            </div>
        </div>
        <div class="row addContact">
            <div class="col-12">
                <input type="text" v-model="addcontacts.name" class="form-control" placeholder="Name">
            </div>
        </div>
        <div class="row addContact">
            <div class="col-12">
                <input type="text" v-model="addcontacts.phone" class="form-control" placeholder="Phone">
            </div>
        </div>
        <div class="row addContact">
            <div class="col-12">
                <input type="text" v-model="addcontacts.email" class="form-control" placeholder="Email">
            </div>
        </div>
        <div class="row addContact">
            <div class="col-12">
                <button  type="submit" class="btn btn-primary w-100">Add Contact</button>
            </div>
        </div>
    </form>
</div>
    
</template>

<script setup>
import { reactive, defineEmits } from "vue";
const emitaddEvent = defineEmits(["add-contacts"]);
 
 const addcontacts = reactive({
     name:"",
     phone:"",
     email:""
 });

 

 function addContact(){
     console.log(addcontacts);
     emitaddEvent("add-contacts", {
        name: addcontacts.name ,
        phone: addcontacts.phone ,
        email: addcontacts.email 
     });
     addcontacts.email = "";
     addcontacts.phone = "";
     addcontacts.name = "";
 }
</script>
<style>
    .addContact{
        padding:20px;
    }
</style>