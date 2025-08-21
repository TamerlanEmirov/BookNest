"use client";

export default function Hero() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-3xl  mx-auto px-6 text-center">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
          Your <span className="text-yellow-600">BookNest</span> —
          <br />
          Buy, Read & Share Stories
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg text-gray-600">
          Kəşf et, al və oxu. Sevdiyin kitablar haqqında fikirlərini paylaş və
          kitabsevərlərlə ünsiyyət qur. BookNest həm{" "}
          <span className="font-semibold text-gray-800">
            e-ticarət, həm də sosial
          </span>{" "}
          məkandır.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-yellow-700 transition">
            Discover Books
          </button>
          <button className="border-2 border-yellow-600 text-yellow-600 px-6 py-3 rounded-lg font-medium hover:bg-yellow-600 hover:text-white transition">
            Join Community
          </button>
        </div>
      </div>
    </section>
  );
}
