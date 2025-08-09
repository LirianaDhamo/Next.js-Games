const getPredictedAge = async (name: string) => {
  const res = await fetch(`https://api.agify.io?name=${name}`);
  return res.json();
};

const getPredictedGender = async (name: string) => {
  const res = await fetch(`https://api.genderize.io?name=${name}`);
  return res.json();
};

const getPredictedCountry = async (name: string) => {
  const res = await fetch(`https://api.nationalize.io?name=${name}`);
  return res.json();
};

interface Params {
  params: {
    name: string;
  };
}

export default async function Page({ params }: Params) {
  const [age, gender, country] = await Promise.all([
    getPredictedAge(params.name),
    getPredictedGender(params.name),
    getPredictedCountry(params.name),
  ]);

  return (
    <div className="px-6 py-20 flex flex-col items-center font-[Poppins] text-gray-800">
      <div className="bg-white bg-opacity-80 backdrop-blur-md shadow-xl rounded-3xl p-10 max-w-md w-full text-pink-800 space-y-6">
        <h1 className="text-3xl font-semibold text-center tracking-wide drop-shadow-sm">
          🎮 Predicted Info 🎲
        </h1>
        <div className="space-y-3 text-lg font-medium">
          <p>
            <span className="font-bold">Name:</span> {params.name}
          </p>
          <p>
            <span className="font-bold">Age:</span> {age?.age ?? "N/A"}
          </p>
          <p>
            <span className="font-bold">Gender:</span> {gender?.gender ?? "N/A"}
          </p>
          <p>
            <span className="font-bold">Country:</span>{" "}
            {country?.country[0]?.country_id ?? "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}