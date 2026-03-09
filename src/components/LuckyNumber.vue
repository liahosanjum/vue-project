<template>
    <div class="WrapperLuckyNumber">
        <div class="row">
            <div class="col-12">
                Lucky Number is :  
                <button @click="generateLuckyNumer()">
                    <span v-if="luckynumber === 0" > Generate Lucky Nuber <br></span>
                    <span v-else > lucky number : {{luckynumber}} </span>


                </button>
            </div>
        </div>
    </div>
</template>


<script setup>
import {ref} from "vue";
let luckynumber = ref(0);
const props = defineProps({
    MaxNumber : {type: Number, default : 100 } ,
});

function generateLuckyNumer(){
    luckynumber.value =  Math.floor (Math.random() * props.MaxNumber);
    console.log(luckynumber.value);
}
</script>

<style>

</style>