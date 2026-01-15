import { Bug, Home, Leaf, Rat, Droplet, Shield } from 'lucide-react';

const pests = [
    {
        name: 'Cockroach Control',
        image: 'https://t4.ftcdn.net/jpg/01/97/88/67/360_F_197886748_lyZ9NXKCycKc3V8Gdabld7mWdloVT8c5.jpg',
        color: 'bg-orange-500'
    },
    {
        name: 'Fly Control',
        image: 'https://images.pexels.com/photos/4592485/pexels-photo-4592485.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
        color: 'bg-orange-500'
    },
    {
        name: 'Yellow Jacket Control',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGbGmRXumgAUjdLUuL0_Wpjimq6YpjLU0Yig&s',
        color: 'bg-orange-500'
    },
    {
        name: 'Carpenter Bees Control',
        image: 'https://w0.peakpx.com/wallpaper/999/293/HD-wallpaper-honey-bee-insect-bee-honey-animal.jpg',
        color: 'bg-orange-500'
    },
    {
        name: 'Mosquito Control',
        image: 'https://t3.ftcdn.net/jpg/07/54/34/18/360_F_754341809_T5h7wD1UZPcZ7eaMGTkOqtW0AFfIN17N.jpg',
        color: 'bg-orange-500'
    },
    {
        name: 'Termite Control',
        image: 'https://t4.ftcdn.net/jpg/00/94/34/59/360_F_94345935_pReoSl1EFz5tuUAAFG230BU0SSBsXmsD.jpg',
        color: 'bg-orange-500'
    },
    {
        name: 'Ant Control',
        image: 'https://img.freepik.com/premium-photo/black-ant-dried-leaves-autumnal-setting_978921-26177.jpg?semt=ais_incoming&w=740&q=80',
        color: 'bg-orange-500'
    },
    {
        name: 'Rodent Control',
        image: 'https://media.gettyimages.com/id/1971317984/video/four-brown-rats-huddle-together-for-warmth-on-a-shelf.jpg?s=640x640&k=20&c=SHfUFVt0R0oop6zdmEhGvvL2D6T9BQG45wAEWCyWv18=',
        color: 'bg-orange-500'
    },
];

export default function CommonPests() {
    return (
        <section id="services" className="py-0 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-blue-600 mb-4">
                        Common Pests Problems
                    </h2>
                    <p className="text-gray-600 text-lg">These Are Basic Different Kinds Of Pests</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 ">
                    {pests.map((pest) => (
                        <div
                            key={pest.name}
                            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-200"
                        >
                            {/* Image Section */}
                            <div className="relative h-38  overflow-hidden">
                                <img
                                    src={pest.image}
                                    alt={pest.name}
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                />
                            </div>

                            {/* Content Section */}
                            <div className="p-2 text-center border-t-4 border-blue-600">
                                <h3 className="text-xl font-bold text-blue-500 mb-2">
                                    {pest.name}
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    {pest.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* <div className="text-center">
                    <a
                        href="tel:9893071016"
                        className="inline-block bg-gradient-to-r from-gray-900 to-gray-800 text-white px-8 py-3 rounded-lg hover:from-gray-800 hover:to-gray-700 font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                        VIEW ALL SERVICES
                    </a>
                </div> */}
            </div>
        </section>
    );
}
