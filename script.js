function openWhatsApp(){
    const phone = '2347050713089'; // WhatsApp expects country code without +
    const url = `https://wa.me/${phone}`;
    window.open(url,'_blank');
}
