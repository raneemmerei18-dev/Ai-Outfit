from django.http import JsonResponse


def home(request):
	return JsonResponse(
		{
			"message": "StyleMatch API is running",
			"status": "ok",
		}
	)
