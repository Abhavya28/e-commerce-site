
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "../../../utils/data";

const Categories = () => {
    const firstRow = categories.slice(0, 3);
    const secondRow = categories.slice(3, 9);
    const thirdRow = categories.slice(9, 12);

    return (
        <section className="bg-gray-50 px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
            {/* ROW 1 - Three Featured Cards */}
            <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {firstRow.map((category, index) => (
                    <Link
                        to={`/category/${category.name.toLowerCase()}`}
                        key={category.id}
                        className="group relative h-72 overflow-hidden rounded-2xl sm:h-80 lg:h-[420px]"
                    >
                        <img
                            src={category.image}
                            alt={category.name}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                        <div className="absolute bottom-0 left-0 p-6">
                            <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-orange-300">
                                0{index + 1} / Featured
                            </span>

                            <h3 className="text-2xl font-bold text-white lg:text-3xl">
                                {category.name}
                            </h3>

                            <p className="mt-2 text-sm text-gray-200">
                                {category.description}
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all group-hover:gap-4">
                                Explore Collection <ArrowRight size={17} />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>

            {/* ROW 2 - Six Tall Cards */}
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {secondRow.map((category) => (
                    <Link
                        to={`/category/${category.name.toLowerCase()}`}
                        key={category.id}
                        className="group"
                    >
                        <div className="relative h-56 overflow-hidden rounded-xl sm:h-64 lg:h-80 xl:h-96">
                            <img
                                src={category.image}
                                alt={category.name}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                            <div className="absolute bottom-0 p-3">
                                <h3 className="text-sm font-bold text-white lg:text-base">
                                    {category.name}
                                </h3>
                                <span className="mt-1 flex items-center gap-1 text-xs text-gray-200">
                                    Explore <ArrowRight size={13} />
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* ROW 3 - Three Horizontal Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {thirdRow.map((category) => (
                    <Link
                        to={`/category/${category.name.toLowerCase()}`}
                        key={category.id}
                        className="group relative flex h-40 overflow-hidden rounded-2xl bg-white shadow-sm sm:h-48 lg:h-56"
                    >
                        <div className="w-2/5 overflow-hidden">
                            <img
                                src={category.image}
                                alt={category.name}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="flex flex-1 flex-col justify-center p-4 lg:p-5">
                            <h3 className="text-base font-bold text-gray-900 lg:text-lg">
                                {category.name}
                            </h3>

                            <p className="mt-2 line-clamp-2 text-xs text-gray-500">
                                {category.description}
                            </p>

                            <span className="mt-3 flex items-center gap-2 text-xs font-bold text-orange-500">
                                Discover More <ArrowRight size={14} />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Categories;
