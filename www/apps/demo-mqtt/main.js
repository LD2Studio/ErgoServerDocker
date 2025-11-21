import mqtt from 'mqtt';

const hostname = window.location.hostname;
// console.log(`Hostname: ${hostname}`);

const client = mqtt.connect(`wss://${hostname}/mqtt`, {
    // clientId: 'web1'
});

client.on('connect', () => {
    if (client.connected) {
        document.getElementById('output').textContent += 'Connected\n';

        client.subscribe('/test', (err) => {
            if (err) {
                console.log(err)
            }

        });
    }
});

client.on('message', (topic, msg) => {
    document.getElementById('output').textContent += msg.toString()+'\n';
});