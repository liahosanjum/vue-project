<template>
    <div class="MainWrapper">
        <div class="pagetitle">
            {{ bcPageTitle}}
        </div>
        <div class="page-content">
            <button @click="counter++" >Clicked {{counter}} times</button>
        </div> 
    </div>
   
</template>

<script>


import { ref } from "vue";
export default {
    setup (){
        const bcPageTitle = "Button Counter";
        const counter = ref(0);
        return {
            bcPageTitle, counter
        };
    },
};
</script>

<style>

</style>