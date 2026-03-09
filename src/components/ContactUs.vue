<template>
    <div class="row contactUsWrapper bg-info p-2 m-2 rounded">
        <div class="col-6">
            <h1>{{pageTitle}}</h1>
            <div>
                <p>Please send an email to {{contactUsEmail}}</p> 
                <p>Name: {{name}}</p> 
                <p>Phone: {{phone}}</p>    
            </div>
        </div>
        <div class="col-3">
            <button  
            @click="toggleFavorite"
            :class="[ isFavorite ? 'btn btn-success':'btn btn-warning' ]" >
                {{ isFavorite ? 'Remove From ' : 'Add to '}}
                Favorite
            </button>
        </div>

    </div>
</template>

<script setup>
import {ref, defineProps} from "vue";
const pageTitle  = "Contact Us";
const contactUsEmail = "vue-learnning@gmail.com"
const props = defineProps({
    name :  { type: String , required: true},
    phone : Number,
    email: { type:String, required: false, default: "email n/a"},
    isFavorite: Boolean,
});

const emitEvent = defineEmits(["update-favorite"]);

function toggleFavorite(){
    emitEvent("update-favorite",[props.isFavorite, props.name]);
}
</script>