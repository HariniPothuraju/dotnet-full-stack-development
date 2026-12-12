interface PaymentModel{
    paymentProcess():void;
}
interface StatusModel{
    postStatus():void;
}
interface VoiceCallModel{
    calling():void;
    receiving():void;
}
interface LocationShareModel{
    liveLocationShare(x:number,y:number):number[];
    currentLocationShare(x:number,y:number):number[];
}
 class StartApplication implements
    PaymentModel,
    StatusModel,
    VoiceCallModel,
    LocationShareModel{
        paymentProcess():void{
            console.log("payment process logic present to send and receive messages..");
        }
         postStatus():void{
            console.log("User posts videos and audios as status")
         }
        calling(): void {
        console.log("User calling");
    }

    receiving(): void {
        console.log("User receiving");
    }

    liveLocationShare(x: number, y: number): number[] {
        return [x, y];
    }

    currentLocationShare(x: number, y: number): number[] {
        return [x, y];
    }

    run(): void {
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();

        let currentLocation = this.currentLocationShare(522.12, 5467.32);
        console.log("Current Location:", currentLocation);

        let liveLocation = this.liveLocationShare(4456.45, 6675.78);
        console.log("Live Location:", liveLocation);
    }
}

let r1 = new StartApplication();

r1.run();



