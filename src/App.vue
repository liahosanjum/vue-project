<template>
    <div>
        {{message}}
    </div>
     <div>
        <add-contact @add-contacts="onAddContacts"></add-contact>
     </div>
     <div class="row">
        <div class="col-12" v-for="contact in contactList" :key="contact.name">
            <ContactUs 
            :name="contact.name" 
            :phone="contact.phone" 
            :email="contact.email" 
            :isFavorite="contact.isFavorite"
            @update-favorite="contact.isFavorite = onUpdateFavorite($event, contact.phone)"></ContactUs>
        </div> 
     </div>

     <div class="row">
         <div class="col-12">
            <ButtonCounter></ButtonCounter>
         </div>
      </div>
     <div class="row">
         <div class="col-12">
             <LuckyNumber></LuckyNumber>
         </div>
     </div>
      
    

</template>


<script>
import {reactive} from "vue";
import ButtonCounter from './components/ButtonCounter.vue';
 
import AddContact from './components/AddContact.vue'; 
import LuckyNumber from './components/LuckyNumber.vue'; 

export default {
  components: { ButtonCounter,AddContact, LuckyNumber },
    setup() {
        const message = "Vue Project";




        const contactList = reactive([
            {
                name : "alli",
                phone: 22342432342,
                email: "alli@gmail.com",
                isFavorite: false,
            },
            {
                name : "walli",
                phone: 345345345,
                email: "walli@gmail.com",
                isFavorite: true,
            },
             {
                name : "khan",
                phone: 9876555555,
                email: "khan@gmail.com",
                isFavorite: true,
            },
            
        ]);


        function onAddContacts(addcontacts){
            addcontacts.isFavorite = false;
            contactList.push(addcontacts);
            console.log(contactList);
}

       
        return {
            message, contactList, onUpdateFavorite, onAddContacts
        };
    },
};

 

function onUpdateFavorite(valuesFromChildComponent,  phoneFromParentComponent){
    console.log("Phone number from current parent components " + phoneFromParentComponent);
    return !valuesFromChildComponent[0];
}
</script>

<style>

</style>
