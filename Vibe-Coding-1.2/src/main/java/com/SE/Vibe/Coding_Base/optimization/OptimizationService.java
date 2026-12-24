package com.SE.Vibe.Coding_Base.optimization;

import java.sql.SQLException;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

import org.springframework.stereotype.Service;

/** Suggests parameters from the stored runs by the four steps of SRS OPT-3. */
@Service
public class OptimizationService {

	private final PastRunRepository repository;
	private final Random random;

	/** @param random the one generator of FT-DT (PLAN.md "Random numbers") */
	public OptimizationService(PastRunRepository repository, Random random) {
		this.repository = repository;
		this.random = random;
	}

	/** @return nothing if there is no run with this ID */
	public Optional<Suggestions> optimize(long runId, FixedParameters fixed) throws SQLException {
		Optional<PastRunRepository.Basis> found = repository.basis(runId);
		if (found.isEmpty()) {
			return Optional.empty();
		}
		RunParameters basis = found.get().parameters();
		List<int[]> candidates = Candidates.draw(found.get().vector(), fixed,
				OptimizationConstants.PREDICTION_RANDOM_SAMPLES, random);
		Predictor predictor = new Predictor(candidates);
		repository.forEach(predictor::add);

		Map<Goal, Suggestion> suggestions = new EnumMap<>(Goal.class);
		predictor.best().forEach((goal, best) -> {
			Prediction prediction = predictor.prediction(best);
			RunParameters parameters = PastRunRepository.parameters(basis.simulationDays(), basis.simulationHours(),
					basis.simulationMinutes(), basis.speedMultiplier(), candidates.get(best));
			suggestions.put(goal, new Suggestion(parameters, prediction.packagesPerHour(), prediction.energyPerHour(),
					prediction.energyPerPackage()));
		});
		return Optional.of(new Suggestions(runId, Collections.unmodifiableMap(suggestions)));
	}
}
