// Legacy AI SDK and OpenAI packages use Zod 3 internals. Install a private
// compatible copy for those consumers while the workspace validates with v4.
module.exports = {
  hooks: {
    readPackage(pkg) {
      const range = pkg.peerDependencies?.zod;
      if (/^\^3\.(0\.0|22\.4|23\.3|23\.8)$/.test(range)) {
        pkg.dependencies = { ...pkg.dependencies, zod: '3.25.76' };
        delete pkg.peerDependencies.zod;
        if (pkg.peerDependenciesMeta) delete pkg.peerDependenciesMeta.zod;
      }
      return pkg;
    },
  },
};
